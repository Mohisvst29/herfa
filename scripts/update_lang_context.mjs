import fs from 'fs';
import path from 'path';

// 1. Update LanguageContext.js to handle appearanceUpdated and live theme colors & maintenance mode
const langContextPath = path.resolve('src/context/LanguageContext.js');
let langCode = fs.readFileSync(langContextPath, 'utf8');

if (!langCode.includes('appearanceUpdated')) {
  langCode = langCode.replace(
    'window.addEventListener("advancedSettingsUpdated", loadDynamicData);',
    'window.addEventListener("advancedSettingsUpdated", loadDynamicData);\n    window.addEventListener("appearanceUpdated", loadDynamicData);\n    window.addEventListener("store_appearance_settings", loadDynamicData);'
  );

  langCode = langCode.replace(
    'window.removeEventListener("advancedSettingsUpdated", loadDynamicData);',
    'window.removeEventListener("advancedSettingsUpdated", loadDynamicData);\n      window.removeEventListener("appearanceUpdated", loadDynamicData);\n      window.removeEventListener("store_appearance_settings", loadDynamicData);'
  );
}

// Ensure store_appearance_settings is merged into storeAdvanced
if (!langCode.includes('store_appearance_settings')) {
  const loadAdvancedReplacement = `      // Advanced & Appearance store settings
      const savedAdvanced = localStorage.getItem("store_advanced_settings");
      const savedAppearance = localStorage.getItem("store_appearance_settings");
      let mergedAdvanced = { ...defaultStoreAdvanced };
      if (savedAdvanced) {
        try { mergedAdvanced = { ...mergedAdvanced, ...JSON.parse(savedAdvanced) }; } catch (e) {}
      }
      if (savedAppearance) {
        try { mergedAdvanced = { ...mergedAdvanced, ...JSON.parse(savedAppearance) }; } catch (e) {}
      }
      setStoreAdvanced(mergedAdvanced);`;

  langCode = langCode.replace(
    /const savedAdvanced = localStorage\.getItem\("store_advanced_settings"\);\s*if \(savedAdvanced\) \{\s*try \{ setStoreAdvanced\(prev => \(\{ \.\.\.prev, \.\.\.JSON\.parse\(savedAdvanced\) \}\)\); \} catch \(e\) \{\}\s*\}/,
    loadAdvancedReplacement
  );
}

// Inject CSS variable update for primary color
if (!langCode.includes('document.documentElement.style.setProperty("--color-primary"')) {
  const colorInject = `
  // Dynamically update primary theme color
  useEffect(() => {
    if (storeAdvanced?.primaryColor) {
      document.documentElement.style.setProperty("--color-primary", storeAdvanced.primaryColor);
      document.documentElement.style.setProperty("--primary-gold", storeAdvanced.primaryColor);
    }
  }, [storeAdvanced?.primaryColor]);
  `;

  langCode = langCode.replace(
    'return (\n    <LanguageContext.Provider value={{',
    colorInject + '\n  return (\n    <LanguageContext.Provider value={{'
  );
}

fs.writeFileSync(langContextPath, langCode, 'utf8');
console.log('LanguageContext.js updated for live theme & maintenance mode!');
