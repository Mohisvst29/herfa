import { execSync } from 'child_process';

const psScript = `
$code = @'
using System;
using System.Runtime.InteropServices;

public class CredReader {
    [DllImport("advapi32.dll", EntryPoint = "CredReadW", CharSet = CharSet.Unicode, SetLastError = true)]
    public static extern bool CredRead(string target, int type, int reservedFlag, out IntPtr credentialPtr);

    [DllImport("advapi32.dll", EntryPoint = "CredFree", SetLastError = true)]
    public static extern void CredFree(IntPtr credentialPtr);

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    public struct CREDENTIAL {
        public int Flags;
        public int Type;
        public string TargetName;
        public string Comment;
        public long LastWritten;
        public int CredentialBlobSize;
        public IntPtr CredentialBlob;
        public int Persist;
        public int AttributeCount;
        public IntPtr Attributes;
        public string TargetAlias;
        public string UserName;
    }

    public static string GetPassword(string target) {
        IntPtr credPtr;
        if (CredRead(target, 1, 0, out credPtr)) {
            CREDENTIAL cred = (CREDENTIAL)Marshal.PtrToStructure(credPtr, typeof(CREDENTIAL));
            string password = Marshal.PtrToStringUni(cred.CredentialBlob, cred.CredentialBlobSize / 2);
            CredFree(credPtr);
            return password;
        }
        return null;
    }
}
'@
Add-Type -TypeDefinition $code
$token = [CredReader]::GetPassword('GitHub - https://api.github.com/Mohisvst29')
if (-not $token) {
    $token = [CredReader]::GetPassword('git:https://github.com')
}
Write-Output "TOKEN:$token"
`;

try {
  const result = execSync(`powershell -Command "${psScript.replace(/\n/g, ' ')}"`, { encoding: 'utf8' });
  console.log('Result:', result.trim());
} catch (e) {
  console.error('Error:', e.message);
}
