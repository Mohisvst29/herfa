$code = @"
using System;
using System.Runtime.InteropServices;
using System.Text;

public class CredReader2 {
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
            byte[] bytes = new byte[cred.CredentialBlobSize];
            Marshal.Copy(cred.CredentialBlob, bytes, 0, cred.CredentialBlobSize);
            CredFree(credPtr);
            
            // Try UTF8 first
            string passUtf8 = Encoding.UTF8.GetString(bytes);
            if (!string.IsNullOrEmpty(passUtf8) && !passUtf8.Contains("\0")) {
                return passUtf8;
            }
            return Encoding.Unicode.GetString(bytes);
        }
        return null;
    }
}
"@
Add-Type -TypeDefinition $code
$token = [CredReader2]::GetPassword('GitHub - https://api.github.com/Mohisvst29')
if (-not $token) {
    $token = [CredReader2]::GetPassword('git:https://github.com')
}
Write-Output "GH_TOKEN:$token"
