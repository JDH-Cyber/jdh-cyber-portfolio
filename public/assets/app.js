// Generated from the FINAL v1 design by tools/convert.py - edit the design or this file, not both.
import { h, Component as PreactComponent, render } from './vendor/preact.module.js';
import htm from './vendor/htm.module.js';
const html = htm.bind(h);
class DCLogic extends PreactComponent {}
class Site extends DCLogic {
heads() { var red = (this.state && this.state.team) === 'red'; return { l1: '01 / DISCIPLINES', l2: '02 / CONSOLE', h2: 'Ask the site anything.', l3: '03 / COVERAGE', h3: 'One threat, three answers.', l4: red ? '05 / CONTACT' : '04 / CONTACT', r1: '01 / OPERATIONS', r1h: 'Break it before they do.', r2: '02 / LAB LOG', r2h: 'Every op ends in a detection.', r3: '03 / TRAINING', r3h: 'Sharpening the offensive edge.', r4: '04 / TERMINAL', r4h: 'Try it. Nothing actually runs.', i0: '00 / INCIDENT', i0h: 'Red team activity detected.' }; }
kb() {
if (this._kb) return this._kb;
var A = 'bash ps cmd';
this._kb = [
{ n: ['whoami'], sh: A, d: 'Prints the account the shell is running as.', t: 'T1033', tn: 'System Owner/User Discovery', ta: 'Discovery', sev: 'low', kw: ['whoami'], sub: [{ m: /\/(priv|groups|all)/i, d: 'Lists the current account\'s privileges or groups - a quick check for SeDebug, SeImpersonate or admin membership.', sev: 'med', kw: ['whoami /priv', 'whoami /groups', 'whoami /all'] }] },
{ n: ['id'], sh: 'bash', d: 'Shows the current user, group IDs and group memberships.', t: 'T1033', tn: 'System Owner/User Discovery', ta: 'Discovery', sev: 'low', kw: ['id'] },
{ n: ['uname', 'hostname'], sh: 'bash', d: 'Prints kernel, OS or host details - used to pick an exploit that fits the target.', t: 'T1082', tn: 'System Information Discovery', ta: 'Discovery', sev: 'low', kw: ['uname', 'hostname'] },
{ n: ['hostname', 'systeminfo'], sh: 'ps cmd', d: 'Prints the host name, OS build and patch level.', t: 'T1082', tn: 'System Information Discovery', ta: 'Discovery', sev: 'low', kw: ['systeminfo', 'hostname'] },
{ n: ['cat', 'get-content', 'gc', 'type'], sh: A, d: 'Prints a file to the screen.', benign: true, sub: [
{ m: /\/etc\/shadow/, d: 'Reads the Linux password hash file - only root should be able to.', t: 'T1003.008', tn: 'OS Credential Dumping: /etc/passwd and /etc/shadow', ta: 'Credential Access', sev: 'high', kw: ['/etc/shadow'], rem: ['Confirm /etc/shadow is 640 root:shadow and alert on any read by a non-root process.', 'Rotate passwords for any account whose hash could have been read.'] },
{ m: /\/etc\/passwd/, d: 'Lists local accounts and their shells.', t: 'T1087.001', tn: 'Account Discovery: Local Account', ta: 'Discovery', sev: 'low', kw: ['/etc/passwd'] },
{ m: /\.ssh\/id_|\.bash_history|ConsoleHost_history/i, d: 'Reads private keys or shell history, which often contain credentials.', t: 'T1552', tn: 'Unsecured Credentials', ta: 'Credential Access', sev: 'high', kw: ['.ssh/id_', '.bash_history', 'ConsoleHost_history'], rem: ['Move secrets out of history and files into a vault; rotate anything exposed.', 'Alert on reads of key and history files by processes other than the owner\'s shell.'] }] },
{ n: ['sudo'], sh: 'bash', d: 'Runs a command as another user (usually root).', t: 'T1548.003', tn: 'Abuse Elevation Control: Sudo and Sudo Caching', ta: 'Privilege Escalation', sev: 'low', kw: ['sudo'], sub: [{ m: /^sudo\s+-l\b/, d: 'Lists what the current user may run with sudo - the first privilege escalation check on a Linux box.', sev: 'med', kw: ['sudo -l'] }] },
{ n: ['find'], sh: 'bash', d: 'Searches the file system.', benign: true, sub: [{ m: /-perm\s+(-|\/)?(4000|u=s|2000|g=s)/, d: 'Hunts for SUID/SGID binaries that run as their owner - a common Linux privilege escalation path.', t: 'T1548.001', tn: 'Abuse Elevation Control: Setuid and Setgid', ta: 'Privilege Escalation', sev: 'med', kw: ['-perm -4000', '-perm -u=s', '-perm /4000'] }] },
{ n: ['ps'], sh: 'bash ps', d: 'Lists running processes - attackers look for security tools and interesting services.', t: 'T1057', tn: 'Process Discovery', ta: 'Discovery', sev: 'low', kw: ['ps aux', 'ps -ef'] },
{ n: ['tasklist', 'get-process', 'gps'], sh: 'ps cmd', d: 'Lists running processes - attackers look for AV/EDR and processes worth injecting into.', t: 'T1057', tn: 'Process Discovery', ta: 'Discovery', sev: 'low', kw: ['tasklist', 'Get-Process'] },
{ n: ['netstat'], sh: A, d: 'Shows open ports and live connections.', t: 'T1049', tn: 'System Network Connections Discovery', ta: 'Discovery', sev: 'low', kw: ['netstat'] },
{ n: ['ss'], sh: 'bash', d: 'Shows listening sockets and live connections.', t: 'T1049', tn: 'System Network Connections Discovery', ta: 'Discovery', sev: 'low', kw: ['ss -'] },
{ n: ['get-nettcpconnection'], sh: 'ps', d: 'Lists TCP connections and listening ports.', t: 'T1049', tn: 'System Network Connections Discovery', ta: 'Discovery', sev: 'low', kw: ['Get-NetTCPConnection'] },
{ n: ['ip', 'ifconfig'], sh: 'bash', d: 'Shows interfaces, addresses and routes - maps where the host sits on the network.', t: 'T1016', tn: 'System Network Configuration Discovery', ta: 'Discovery', sev: 'low', kw: ['ifconfig', 'ip a', 'ip route'] },
{ n: ['ipconfig', 'get-netipconfiguration', 'route', 'arp'], sh: 'ps cmd', d: 'Shows adapters, addresses, routes or neighbors.', t: 'T1016', tn: 'System Network Configuration Discovery', ta: 'Discovery', sev: 'low', kw: ['ipconfig', 'arp -a', 'route print'] },
{ n: ['nmap'], sh: A, d: 'Scans hosts for open ports and service versions.', t: 'T1046', tn: 'Network Service Discovery', ta: 'Discovery', sev: 'med', kw: ['nmap'], rem: ['Alert on one internal source touching many ports or hosts in a short window (firewall or Zeek logs).', 'Block scanner tooling on endpoints that are not approved for it.'] },
{ n: ['ping'], sh: A, d: 'Checks whether a host is up.', t: 'T1018', tn: 'Remote System Discovery', ta: 'Discovery', sev: 'info', kw: ['ping'] },
{ n: ['curl', 'wget', 'invoke-webrequest', 'iwr', 'invoke-restmethod', 'irm'], sh: 'bash ps', d: 'Downloads or sends data over HTTP(S).', t: 'T1105', tn: 'Ingress Tool Transfer', ta: 'Command and Control', sev: 'med', kw: ['curl', 'wget', 'Invoke-WebRequest', 'iwr'] },
{ n: ['certutil'], sh: 'ps cmd', d: 'Built-in certificate tool.', benign: true, sub: [
{ m: /-urlcache/i, d: 'Abuses the certificate tool to download a file - a classic living-off-the-land download.', t: 'T1105', tn: 'Ingress Tool Transfer', ta: 'Command and Control', sev: 'high', kw: ['certutil -urlcache', 'certutil.exe -urlcache'] },
{ m: /-decode/i, d: 'Decodes a base64 file, often to unpack a payload past content filters.', t: 'T1140', tn: 'Deobfuscate/Decode Files or Information', ta: 'Defense Evasion', sev: 'med', kw: ['certutil -decode'] }] },
{ n: ['bitsadmin'], sh: 'ps cmd', d: 'Creates background transfer jobs - abused to download files quietly or persist.', t: 'T1197', tn: 'BITS Jobs', ta: 'Defense Evasion', sev: 'med', kw: ['bitsadmin /transfer', 'bitsadmin'] },
{ n: ['chmod'], sh: 'bash', d: 'Changes file permissions.', benign: true, sub: [
{ m: /(u\+s|\b4[0-7]{3}\b)/, d: 'Sets the SUID bit so the file runs as its owner - a way to leave a root backdoor.', t: 'T1548.001', tn: 'Abuse Elevation Control: Setuid and Setgid', ta: 'Privilege Escalation', sev: 'high', kw: ['chmod u+s', 'chmod 4'] },
{ m: /\+x/, d: 'Makes a file executable - usually right after downloading a tool.', t: 'T1222.002', tn: 'File and Directory Permissions Modification: Linux', ta: 'Defense Evasion', sev: 'low', kw: ['chmod +x'] }] },
{ n: ['crontab'], sh: 'bash', d: 'Edits scheduled jobs - a common way to survive reboots.', t: 'T1053.003', tn: 'Scheduled Task/Job: Cron', ta: 'Persistence', sev: 'med', kw: ['crontab'], sub: [{ m: /\s-l\b/, d: 'Lists the current user\'s cron jobs.', sev: 'low' }] },
{ n: ['ssh'], sh: A, d: 'Opens a remote shell over SSH.', t: 'T1021.004', tn: 'Remote Services: SSH', ta: 'Lateral Movement', sev: 'low', kw: ['ssh '], sub: [{ m: /\s-[LRD]\s/, d: 'Builds an SSH tunnel to reach networks the attacker cannot touch directly.', t: 'T1572', tn: 'Protocol Tunneling', ta: 'Command and Control', sev: 'med', kw: ['ssh -L', 'ssh -R', 'ssh -D'] }] },
{ n: ['history'], sh: 'bash', d: 'Shows previous commands.', benign: true, sub: [{ m: /\s-c\b/, d: 'Wipes the shell history to hide what was run.', t: 'T1070.003', tn: 'Indicator Removal: Clear Command History', ta: 'Defense Evasion', sev: 'med', kw: ['history -c'] }] },
{ n: ['unset', 'export'], sh: 'bash', d: 'Changes shell variables.', benign: true, sub: [{ m: /HISTFILE|HISTSIZE=0/, d: 'Stops the shell from recording history.', t: 'T1070.003', tn: 'Indicator Removal: Clear Command History', ta: 'Defense Evasion', sev: 'med', kw: ['HISTFILE', 'HISTSIZE=0'] }] },
{ n: ['base64'], sh: 'bash', d: 'Encodes or decodes base64.', benign: true, sub: [{ m: /\s(-d|--decode)\b/, d: 'Decodes base64 - often a hidden script or payload.', t: 'T1140', tn: 'Deobfuscate/Decode Files or Information', ta: 'Defense Evasion', sev: 'med', kw: ['base64 -d', 'base64 --decode'] }] },
{ n: ['nc', 'ncat', 'netcat'], sh: 'bash', d: 'Raw TCP/UDP connections - a swiss army knife for moving data.', t: 'T1095', tn: 'Non-Application Layer Protocol', ta: 'Command and Control', sev: 'med', kw: ['nc ', 'ncat'], sub: [{ m: /\s-(e|c)\s/, d: 'Hands a shell to whoever connects - the classic reverse/bind shell pattern.', t: 'T1059.004', tn: 'Command and Scripting Interpreter: Unix Shell', ta: 'Execution', sev: 'high', kw: ['nc -e', 'ncat -e', 'nc -c'] }] },
{ n: ['python', 'python3'], sh: 'bash', d: 'Runs Python.', benign: true, sub: [{ m: /pty\.spawn/, d: 'Upgrades a raw shell into an interactive terminal - typical right after landing a reverse shell.', t: 'T1059.006', tn: 'Command and Scripting Interpreter: Python', ta: 'Execution', sev: 'med', kw: ['pty.spawn'] }] },
{ n: ['hydra'], sh: 'bash', d: 'Online password guessing against a live login service.', t: 'T1110.001', tn: 'Brute Force: Password Guessing', ta: 'Credential Access', sev: 'high', kw: ['hydra'], rem: ['Lock out or throttle after repeated failures and alert on bursts of 4625 / auth failures from one source.', 'Enforce MFA on every exposed login.'] },
{ n: ['hashcat', 'john'], sh: A, d: 'Cracks password hashes offline.', t: 'T1110.002', tn: 'Brute Force: Password Cracking', ta: 'Credential Access', sev: 'med', kw: ['hashcat', 'john'], rem: ['Cracking happens offline - detect the hash theft that came before it.', 'Enforce long passphrases so stolen hashes are not worth cracking.'] },
{ n: ['gobuster', 'ffuf', 'dirb', 'feroxbuster'], sh: 'bash', d: 'Brute-forces web paths with a wordlist.', t: 'T1595.003', tn: 'Active Scanning: Wordlist Scanning', ta: 'Reconnaissance', sev: 'med', kw: ['gobuster', 'ffuf', 'dirb', 'feroxbuster'] },
{ n: ['sqlmap'], sh: 'bash', d: 'Automates SQL injection testing against a web app.', t: 'T1190', tn: 'Exploit Public-Facing Application', ta: 'Initial Access', sev: 'high', kw: ['sqlmap'] },
{ n: ['crackmapexec', 'cme', 'nxc', 'netexec'], sh: 'bash', d: 'Tests credentials and runs commands across many Windows hosts over SMB/WinRM.', t: 'T1021.002', tn: 'Remote Services: SMB/Windows Admin Shares', ta: 'Lateral Movement', sev: 'high', kw: ['crackmapexec', 'nxc', 'netexec'] },
{ n: ['impacket-secretsdump', 'secretsdump.py', 'secretsdump'], sh: 'bash', d: 'Dumps password hashes from the SAM, LSA secrets or a domain controller (DCSync).', t: 'T1003.006', tn: 'OS Credential Dumping: DCSync', ta: 'Credential Access', sev: 'crit', kw: ['secretsdump'], rem: ['Alert on 4662 replication requests (DS-Replication-Get-Changes) from anything that is not a DC.', 'Reset krbtgt twice and all privileged passwords if this was real.'] },
{ n: ['bloodhound-python', 'sharphound', 'invoke-bloodhound'], sh: 'bash ps', d: 'Maps users, groups, sessions and ACLs in Active Directory to find a path to Domain Admin.', t: 'T1087.002', tn: 'Account Discovery: Domain Account', ta: 'Discovery', sev: 'med', kw: ['bloodhound', 'sharphound'] },
{ n: ['kerbrute'], sh: 'bash', d: 'Uses Kerberos to check which usernames exist.', t: 'T1087.002', tn: 'Account Discovery: Domain Account', ta: 'Discovery', sev: 'med', kw: ['kerbrute'], sub: [{ m: /passwordspray|bruteuser/, d: 'Sprays one password across many accounts over Kerberos.', t: 'T1110.003', tn: 'Brute Force: Password Spraying', ta: 'Credential Access', sev: 'high', kw: ['kerbrute passwordspray'] }] },
{ n: ['responder'], sh: 'bash', d: 'Answers LLMNR/NBT-NS name lookups to capture Windows password hashes.', t: 'T1557.001', tn: 'Adversary-in-the-Middle: LLMNR/NBT-NS Poisoning', ta: 'Credential Access', sev: 'high', kw: ['responder'], rem: ['Disable LLMNR and NBT-NS by GPO.', 'Enforce SMB signing so captured hashes cannot be relayed.'] },
{ n: ['msfconsole', 'msfvenom'], sh: 'bash', d: 'Metasploit - an exploitation and payload framework.', t: 'T1588.002', tn: 'Obtain Capabilities: Tool', ta: 'Resource Development', sev: 'low', kw: ['msfconsole', 'msfvenom'] },
{ n: ['evil-winrm'], sh: 'bash', d: 'Opens a PowerShell session on a Windows host over WinRM.', t: 'T1021.006', tn: 'Remote Services: Windows Remote Management', ta: 'Lateral Movement', sev: 'high', kw: ['evil-winrm'] },
{ n: ['get-localuser', 'get-localgroupmember'], sh: 'ps', d: 'Lists local users or local group members.', t: 'T1087.001', tn: 'Account Discovery: Local Account', ta: 'Discovery', sev: 'low', kw: ['Get-LocalUser', 'Get-LocalGroupMember'] },
{ n: ['get-aduser', 'get-adcomputer', 'get-addomain', 'get-adgroup'], sh: 'ps', d: 'Queries Active Directory for users, computers or the domain.', t: 'T1087.002', tn: 'Account Discovery: Domain Account', ta: 'Discovery', sev: 'med', kw: ['Get-ADUser', 'Get-ADComputer', 'Get-ADDomain'] },
{ n: ['get-adgroupmember'], sh: 'ps', d: 'Lists members of an AD group - usually Domain Admins.', t: 'T1069.002', tn: 'Permission Groups Discovery: Domain Groups', ta: 'Discovery', sev: 'med', kw: ['Get-ADGroupMember'] },
{ n: ['net', 'net1'], sh: 'ps cmd', d: 'Legacy Windows networking and account tool.', t: 'T1087.001', tn: 'Account Discovery: Local Account', ta: 'Discovery', sev: 'low', kw: ['net user', 'net1 user'], sub: [
{ m: /user\s+\S+\s+\S+\s+\/add/i, d: 'Creates a new local account - a simple backdoor.', t: 'T1136.001', tn: 'Create Account: Local Account', ta: 'Persistence', sev: 'high', kw: ['/add'], rem: ['Delete the account and alert on 4720 (account created) outside provisioning tools.', 'Review who can create accounts on servers.'] },
{ m: /group\s+["']?domain admins/i, d: 'Lists who is in Domain Admins - the attacker\'s target list.', t: 'T1069.002', tn: 'Permission Groups Discovery: Domain Groups', ta: 'Discovery', sev: 'med', kw: ['domain admins'] },
{ m: /localgroup\s+administrators/i, d: 'Lists local administrators.', t: 'T1069.001', tn: 'Permission Groups Discovery: Local Groups', ta: 'Discovery', sev: 'low', kw: ['localgroup administrators'] },
{ m: /\/domain/i, d: 'Queries domain accounts from the domain controller.', t: 'T1087.002', tn: 'Account Discovery: Domain Account', ta: 'Discovery', sev: 'med', kw: ['/domain'] },
{ m: /\s(view|share)\b/i, d: 'Lists shared folders on this or other hosts.', t: 'T1135', tn: 'Network Share Discovery', ta: 'Discovery', sev: 'low', kw: ['net view', 'net share'] }] },
{ n: ['nltest'], sh: 'ps cmd', d: 'Lists domain controllers and domain trusts.', t: 'T1482', tn: 'Domain Trust Discovery', ta: 'Discovery', sev: 'med', kw: ['nltest'] },
{ n: ['invoke-expression', 'iex'], sh: 'ps', d: 'Runs a string as PowerShell code - the "execute" half of download-and-execute.', t: 'T1059.001', tn: 'Command and Scripting Interpreter: PowerShell', ta: 'Execution', sev: 'high', kw: ['Invoke-Expression', 'IEX'] },
{ n: ['powershell', 'pwsh', 'powershell.exe'], sh: A, d: 'Starts PowerShell.', t: 'T1059.001', tn: 'Command and Scripting Interpreter: PowerShell', ta: 'Execution', sev: 'low', kw: ['powershell'], sub: [
{ m: /\s-(e|en|enc|encodedcommand)\s/i, d: 'Runs a base64-encoded command so the real code is hidden from a quick look.', t: 'T1027.010', tn: 'Obfuscated Files or Information: Command Obfuscation', ta: 'Defense Evasion', sev: 'high', kw: ['-enc', '-EncodedCommand'] },
{ m: /\s-w(indowstyle)?\s+h(idden)?/i, d: 'Runs PowerShell with no visible window.', t: 'T1564.003', tn: 'Hide Artifacts: Hidden Window', ta: 'Defense Evasion', sev: 'med', kw: ['-w hidden', '-WindowStyle Hidden'] },
{ m: /\s-(ep|executionpolicy)\s+bypass/i, d: 'Starts PowerShell with script restrictions turned off.', sev: 'med', kw: ['-ep bypass', '-ExecutionPolicy Bypass'] }] },
{ n: ['set-mppreference'], sh: 'ps', d: 'Changes Microsoft Defender settings.', t: 'T1562.001', tn: 'Impair Defenses: Disable or Modify Tools', ta: 'Defense Evasion', sev: 'med', kw: ['Set-MpPreference'], sub: [{ m: /-disable/i, d: 'Turns off Defender protections such as real-time monitoring.', sev: 'crit', kw: ['Set-MpPreference', 'Disable'] }] },
{ n: ['add-mppreference'], sh: 'ps', d: 'Adds Defender settings.', t: 'T1562.001', tn: 'Impair Defenses: Disable or Modify Tools', ta: 'Defense Evasion', sev: 'med', kw: ['Add-MpPreference'], sub: [{ m: /-exclusion/i, d: 'Adds a Defender exclusion so a folder or process is never scanned.', sev: 'high', kw: ['Add-MpPreference', 'Exclusion'] }] },
{ n: ['get-mpcomputerstatus'], sh: 'ps', d: 'Checks whether Defender is on and up to date.', t: 'T1518.001', tn: 'Software Discovery: Security Software Discovery', ta: 'Discovery', sev: 'low', kw: ['Get-MpComputerStatus'] },
{ n: ['clear-eventlog', 'remove-eventlog'], sh: 'ps', d: 'Wipes a Windows event log.', t: 'T1070.001', tn: 'Indicator Removal: Clear Windows Event Logs', ta: 'Defense Evasion', sev: 'high', kw: ['Clear-EventLog'] },
{ n: ['wevtutil'], sh: 'ps cmd', d: 'Queries and manages Windows event logs.', benign: true, sub: [{ m: /\s(cl|clear-log)\s/i, d: 'Clears a Windows event log to erase evidence.', t: 'T1070.001', tn: 'Indicator Removal: Clear Windows Event Logs', ta: 'Defense Evasion', sev: 'high', kw: ['wevtutil cl', 'wevtutil clear-log'], rem: ['Alert on 1102 / 104 (log cleared) - it should almost never happen.', 'Forward logs off-host to the SIEM or log pipeline in near real time so local clearing cannot erase them.'] }] },
{ n: ['schtasks'], sh: 'ps cmd', d: 'Manages scheduled tasks.', t: 'T1053.005', tn: 'Scheduled Task/Job: Scheduled Task', ta: 'Persistence', sev: 'low', kw: ['schtasks'], sub: [{ m: /\/create/i, d: 'Creates a scheduled task - a common way to run code at logon or on a timer.', sev: 'med', kw: ['schtasks /create'] }] },
{ n: ['register-scheduledtask', 'new-scheduledtask'], sh: 'ps', d: 'Creates a scheduled task.', t: 'T1053.005', tn: 'Scheduled Task/Job: Scheduled Task', ta: 'Persistence', sev: 'med', kw: ['Register-ScheduledTask'] },
{ n: ['reg'], sh: 'ps cmd', d: 'Reads or changes the Windows registry.', t: 'T1012', tn: 'Query Registry', ta: 'Discovery', sev: 'low', kw: ['reg query'], sub: [
{ m: /save\s+hklm\\(sam|system|security)/i, d: 'Saves the SAM/SYSTEM hives so password hashes can be extracted offline.', t: 'T1003.002', tn: 'OS Credential Dumping: Security Account Manager', ta: 'Credential Access', sev: 'crit', kw: ['reg save', 'hklm\\sam'] },
{ m: /add\s+\S*currentversion\\run/i, d: 'Adds a Run key so a program starts at every logon.', t: 'T1547.001', tn: 'Boot or Logon Autostart: Registry Run Keys', ta: 'Persistence', sev: 'high', kw: ['CurrentVersion\\Run'] }] },
{ n: ['new-itemproperty', 'set-itemproperty'], sh: 'ps', d: 'Writes a registry value.', benign: true, sub: [{ m: /currentversion\\run/i, d: 'Adds a Run key so a program starts at every logon.', t: 'T1547.001', tn: 'Boot or Logon Autostart: Registry Run Keys', ta: 'Persistence', sev: 'high', kw: ['CurrentVersion\\Run'] }] },
{ n: ['invoke-atomictest'], sh: 'ps', d: 'Runs an Atomic Red Team test - a safe, documented simulation of one ATT&CK technique.', t: 'T1059.001', tn: 'Atomic Red Team test', ta: 'Execution', sev: 'med', kw: ['Invoke-AtomicTest'] },
{ n: ['invoke-mimikatz', 'mimikatz', 'mimikatz.exe'], sh: 'ps cmd', d: 'Pulls passwords, hashes and Kerberos tickets out of memory.', t: 'T1003.001', tn: 'OS Credential Dumping: LSASS Memory', ta: 'Credential Access', sev: 'crit', kw: ['mimikatz', 'sekurlsa'], rem: ['Enable LSA protection (RunAsPPL) and Credential Guard.', 'Alert on any process opening lsass.exe with read access that is not a known security tool.'] },
{ n: ['rundll32'], sh: 'ps cmd', d: 'Runs a function inside a DLL - a trusted binary often abused to run code.', t: 'T1218.011', tn: 'System Binary Proxy Execution: Rundll32', ta: 'Defense Evasion', sev: 'med', kw: ['rundll32'], sub: [{ m: /comsvcs.*minidump/i, d: 'Uses a built-in DLL to dump LSASS memory to disk.', t: 'T1003.001', tn: 'OS Credential Dumping: LSASS Memory', ta: 'Credential Access', sev: 'crit', kw: ['comsvcs', 'MiniDump'] }] },
{ n: ['enter-pssession', 'invoke-command'], sh: 'ps', d: 'Runs PowerShell on another machine over WinRM.', t: 'T1021.006', tn: 'Remote Services: Windows Remote Management', ta: 'Lateral Movement', sev: 'med', kw: ['Enter-PSSession', 'Invoke-Command'] },
{ n: ['get-wmiobject', 'gwmi', 'get-ciminstance', 'wmic'], sh: 'ps cmd', d: 'Queries WMI for system details.', t: 'T1047', tn: 'Windows Management Instrumentation', ta: 'Execution', sev: 'low', kw: ['wmic', 'Get-WmiObject', 'Get-CimInstance'], sub: [
{ m: /process\s+call\s+create/i, d: 'Starts a process through WMI, locally or on a remote host.', sev: 'high', kw: ['process call create'] },
{ m: /antivirusproduct/i, d: 'Asks Windows which antivirus is installed.', t: 'T1518.001', tn: 'Software Discovery: Security Software Discovery', ta: 'Discovery', sev: 'low', kw: ['AntiVirusProduct'] }] },
{ n: ['vssadmin'], sh: 'ps cmd', d: 'Manages Volume Shadow Copies (Windows restore points).', benign: true, sub: [{ m: /delete\s+shadows/i, d: 'Deletes restore points so files cannot be recovered - almost always seen right before ransomware.', t: 'T1490', tn: 'Inhibit System Recovery', ta: 'Impact', sev: 'crit', kw: ['vssadmin delete shadows'] }] },
{ n: ['bcdedit'], sh: 'ps cmd', d: 'Edits boot configuration.', benign: true, sub: [{ m: /recoveryenabled\s+no/i, d: 'Turns off Windows recovery - another pre-ransomware step.', t: 'T1490', tn: 'Inhibit System Recovery', ta: 'Impact', sev: 'crit', kw: ['recoveryenabled no'] }] },
{ n: ['mshta'], sh: 'ps cmd', d: 'Runs HTML applications - abused to run script from a URL.', t: 'T1218.005', tn: 'System Binary Proxy Execution: Mshta', ta: 'Defense Evasion', sev: 'high', kw: ['mshta'] },
{ n: ['regsvr32'], sh: 'ps cmd', d: 'Registers DLLs.', t: 'T1218.010', tn: 'System Binary Proxy Execution: Regsvr32', ta: 'Defense Evasion', sev: 'med', kw: ['regsvr32'], sub: [{ m: /\/i:http|scrobj/i, d: 'Loads a remote script through regsvr32 ("Squiblydoo").', sev: 'high', kw: ['scrobj', '/i:http'] }] },
{ n: ['attrib'], sh: 'ps cmd', d: 'Changes file attributes.', benign: true, sub: [{ m: /\+h/i, d: 'Hides a file from normal directory listings.', t: 'T1564.001', tn: 'Hide Artifacts: Hidden Files and Directories', ta: 'Defense Evasion', sev: 'low', kw: ['attrib +h'] }] },
{ n: ['bash', 'sh', 'zsh'], sh: 'bash', d: 'Starts a shell, or runs whatever is piped into it.', benign: true },
{ n: ['ls', 'pwd', 'cd', 'echo', 'touch', 'mkdir', 'cp', 'mv', 'grep', 'head', 'tail', 'less', 'nano', 'vi', 'vim', 'dir', 'man', 'date', 'w', 'last', 'df', 'du', 'which'], sh: 'bash', d: 'Everyday shell command - harmless on its own.', benign: true },
{ n: ['get-childitem', 'gci', 'ls', 'dir', 'get-location', 'pwd', 'set-location', 'cd', 'write-output', 'echo', 'select-string', 'get-help', 'get-date', 'get-command', 'mkdir', 'copy-item', 'move-item'], sh: 'ps', d: 'Everyday PowerShell command - harmless on its own.', benign: true },
{ n: ['dir', 'cd', 'echo', 'ver', 'date', 'time', 'mkdir', 'copy', 'move', 'find', 'findstr', 'set', 'title', 'more', 'tree', 'where'], sh: 'cmd', d: 'Everyday cmd command - harmless on its own.', benign: true }
];
return this._kb;
}
tacticOrder() { return ['Reconnaissance', 'Resource Development', 'Initial Access', 'Execution', 'Persistence', 'Privilege Escalation', 'Defense Evasion', 'Credential Access', 'Discovery', 'Lateral Movement', 'Collection', 'Command and Control', 'Exfiltration', 'Impact']; }
tacticRem(ta) {
return ({
'Discovery': ['Discovery alone is low signal - alert when 3+ discovery commands run from one session within 10 minutes.', 'Exclude known IT and monitoring scripts by parent process and account.'],
'Credential Access': ['Reset credentials for the account and anything it could reach.', 'Enable LSA protection / Credential Guard and limit who can read credential stores.'],
'Persistence': ['Remove the task, key or account and hunt for the same artifact across the environment.', 'Alert on persistence created by non-admin users or unusual parent processes.'],
'Defense Evasion': ['Re-enable the control right away and confirm tamper protection is on.', 'Alert on any change to security tooling outside a change window.'],
'Execution': ['Keep PowerShell in Constrained Language Mode where possible, with AMSI and 4104 logging on.', 'Walk the parent process chain back to how the session started.'],
'Lateral Movement': ['Limit remote admin protocols to jump hosts and alert on new source-to-destination pairs.', 'Network-contain the source host if the movement was not expected.'],
'Command and Control': ['Block the destination at the web proxy and perimeter firewall, then hunt for other hosts talking to it.', 'Quarantine downloaded files and submit hashes for analysis.'],
'Privilege Escalation': ['Audit sudo rules and SUID binaries and remove anything not required.', 'Alert on privilege checks run by non-admin or service accounts.'],
'Initial Access': ['Patch or WAF-protect the target app and review its logs for successful injection.', 'Rate-limit and alert on scanner user agents at the edge.'],
'Reconnaissance': ['Rate-limit and block scanning sources at the edge.', 'Alert on bursts of 404s from one source.'],
'Impact': ['Isolate the host immediately - this usually comes right before encryption.', 'Verify offline backups and restore points are intact.'],
'Resource Development': ['Tooling is staged on the attacker side - detect what it does next on your hosts.']
})[ta] || ['Review the activity and add it to a detection if it is not expected.'];
}
sevRank(s) { return ({ info: 0, low: 1, med: 2, high: 3, crit: 4 })[s] || 0; }
analyze(shell, raw) {
var self = this, kb = this.kb(), names = { bash: 'bash', ps: 'PowerShell', cmd: 'cmd' };
var q = (raw.match(/"/g) || []).length, sq = shell === 'bash' ? (raw.match(/'/g) || []).length : 0;
if (q % 2 || sq % 2) {
return [{ ok: false, msg: shell === 'bash' ? 'bash: syntax error: unexpected end of file (unclosed quote)' : shell === 'ps' ? 'ParserError: The string is missing the terminator: ".' : 'The syntax of the command is incorrect. (unclosed quote)' }];
}
var segs = raw.split(shell === 'cmd' ? /\s*(?:&&|\|\||&|\|)\s*/ : /\s*(?:&&|\|\||;|\|)\s*/).filter(function (x) { return x.trim(); });
var out = segs.map(function (seg) {
seg = seg.trim();
var parts = seg.split(/\s+/), first = parts[0];
var lead = '';
if (shell === 'bash' && first === 'sudo' && parts[1] && parts[1] !== '-l') { lead = 'with root privileges: '; seg = parts.slice(1).join(' '); parts = parts.slice(1); first = parts[0]; }
var key = first.replace(/^\.\//, '').replace(/^.*[\\/]/, '');
var low = key.toLowerCase().replace(/\.exe$/, '');
var look = shell === 'bash' ? key : low;
var hit = null, elsewhere = [];
kb.forEach(function (e) {
var match = shell === 'bash' ? e.n.indexOf(look) >= 0 : e.n.indexOf(low) >= 0;
if (!match) { if (e.n.indexOf(low) >= 0) e.sh.split(' ').forEach(function (s2) { if (s2 !== shell && elsewhere.indexOf(s2) < 0) elsewhere.push(s2); }); return; }
if (e.sh.split(' ').indexOf(shell) >= 0) { if (!hit) hit = e; }
else e.sh.split(' ').forEach(function (s2) { if (elsewhere.indexOf(s2) < 0) elsewhere.push(s2); });
});
if (!hit) {
var hint = elsewhere.length ? ' (valid in ' + elsewhere.map(function (s2) { return names[s2]; }).join(' / ') + ' - switch shells)' : '';
var msg = shell === 'bash' ? 'bash: ' + key + ': command not found' : shell === 'ps' ? key + ' : The term \'' + key + '\' is not recognized as the name of a cmdlet, function, script file, or operable program.' : '\'' + key + '\' is not recognized as an internal or external command, operable program or batch file.';
return { ok: false, msg: msg + hint, seg: seg };
}
var r = Object.assign({}, hit);
var segFull = (lead ? 'sudo ' : '') + seg;
(hit.sub || []).some(function (sb) { if (sb.m.test(segFull) || sb.m.test(seg)) { Object.keys(sb).forEach(function (k2) { if (k2 !== 'm') r[k2] = sb[k2]; }); if (sb.t) r.benign = false; if (sb.d && !sb.t && hit.benign) r.benign = true; return true; } return false; });
if (r.benign && !r.t) return { ok: true, benign: true, d: lead + r.d, seg: seg };
return { ok: true, benign: !!r.benign, d: lead + r.d, t: r.t, tn: r.tn, ta: r.ta, sev: r.sev, kw: r.kw || [key], rem: r.rem || self.tacticRem(r.ta), seg: seg };
});
var whole = raw.toLowerCase();
if (/(curl|wget|iwr|invoke-webrequest|irm|invoke-restmethod)[^|;&]*\|\s*(ba)?sh\b/.test(whole) || /iex\s*\(?\s*\(?\s*(new-object|iwr|invoke-webrequest|irm)/.test(whole) || /(iwr|irm|invoke-webrequest|invoke-restmethod)[^|]*\|\s*iex/.test(whole)) {
out.push({ ok: true, d: 'Download-and-execute: pulls code from the network and runs it straight from memory without saving a file.', t: shell === 'bash' ? 'T1059.004' : 'T1059.001', tn: shell === 'bash' ? 'Command and Scripting Interpreter: Unix Shell' : 'Command and Scripting Interpreter: PowerShell', ta: 'Execution', sev: 'crit', kw: shell === 'bash' ? ['| sh', '| bash'] : ['IEX', 'DownloadString'], rem: ['Block script downloads from uncategorized domains at the proxy.', 'Alert on any shell or PowerShell process whose parent is a downloader.'], seg: 'combined pipeline', combo: true });
}
return out;
}

runCmd(raw) {
var self = this, st = this.state || {}, sh = st.termShell || 'bash';
raw = (raw || '').trim();
if (!raw) return;
var lowr = raw.toLowerCase();
if (lowr === 'clear' || lowr === 'cls') { this.setState({ term: [] }); return; }
var res = lowr === 'help' ? [{ help: true }] : this.analyze(sh, raw);
var host = sh === 'bash' ? 'LAB-LNX01' : 'LAB-WS01';
var d = new Date(), ts = [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (x) { return (x < 10 ? '0' : '') + x; }).join(':');
var log = (st.redLog || []).slice();
res.forEach(function (r) { if (r.ok && r.t && !r.benign) log.push({ ts: ts, host: host, sh: sh, cmd: raw, t: r.t, tn: r.tn, ta: r.ta, sev: r.sev, kw: r.kw, rem: r.rem }); });
var hist = (st.cmdHist || []).concat([raw]).slice(-30);
this.setState({ term: (st.term || []).concat([{ sh: sh, cmd: raw, res: res }]).slice(-10), redLog: log.slice(-60), cmdHist: hist, incBuilt: false, incStart: null });
this._hi = hist.length;
this.later(function () { var el = document.getElementById('cmdin'); if (el) el.focus({ preventScroll: true }); }, 30);
}
suggFor(sh) {
return ({
bash: ['whoami', 'sudo -l', 'cat /etc/shadow', 'find / -perm -4000', 'nmap -sV <target>', 'curl <url> | bash'],
ps: ['whoami /priv', 'Get-ADGroupMember "Domain Admins"', 'Set-MpPreference -DisableRealtimeMonitoring $true', 'powershell -enc <base64>', 'IEX (iwr <url>)', 'Invoke-AtomicTest T1003'],
cmd: ['net group "domain admins" /domain', 'nltest /dclist:<domain>', 'reg save hklm\\sam <file>', 'vssadmin delete shadows /all', 'certutil -urlcache -f <url> <file>', 'wevtutil cl Security']
})[sh] || [];
}
focusDet(t) {
var st = this.state || {}, self = this;
var go = function () { var el = document.getElementById('det-' + t.replace(/\./g, '-')); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
if (st.incBuilt) { this.setState({ hlDet: t }); this.later(go, 60); }
else { this.setState({ hlDet: t, incStart: st.incStart || Date.now(), incBuilt: false }); }
}
promptFor(sh) { return sh === 'ps' ? 'PS C:\\Users\\redteam>' : sh === 'cmd' ? 'C:\\Users\\redteam>' : 'redteam@lab-lnx01:~$'; }

componentDidMount() {
var self = this;
this._timers = [];
this._kd = function (e) { if (self._keysFn) self._keysFn(e); };
document.addEventListener('keydown', this._kd);
fetch('/api/visitor', { cache: 'no-store' })
.then(function (r) { return r.ok ? r.json() : null; })
.then(function (j) { self.setState({ visitor: j || { failed: true } }); })
.catch(function () { self.setState({ visitor: { failed: true } }); });
this._tick = setInterval(function () {
if ((self.props.ticker ?? true) === false) return;
var cur = (self.state && self.state.ev) || 1284302;
self.setState({ ev: cur + 3 + Math.floor(Math.random() * 38) });
}, 1100);

// severity rail: scroll progress + active section
var raf = 0;
this._onScroll = function () {
if (raf) return;
raf = requestAnimationFrame(function () {
raf = 0;
var de = document.documentElement;
var max = Math.max(1, de.scrollHeight - window.innerHeight);
var prog = Math.round(Math.min(1, Math.max(0, window.scrollY / max)) * 200) / 2;
var act = 0;
self.ids().forEach(function (id, i) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) act = i; });
var st = self.state || {};
if (st.prog !== prog || st.act !== act) self.setState({ prog: prog, act: act });
});
};
window.addEventListener('scroll', this._onScroll, { passive: true });
this._onScroll();

// heading scramble on first view
this._scrIv = setInterval(function () {
var ss = (self.state && self.state.scrStart) || {}, now = Date.now();
var stt = self.state || {};
if (stt.incStart && !stt.incBuilt) { if (now - stt.incStart >= 1600) self.setState({ incBuilt: true, incStart: null }); else self.setState({ scrN: now }); return; }
if (Object.keys(ss).some(function (k) { return now - ss[k] < 900; })) self.setState({ scrN: now });
}, 40);
if ('IntersectionObserver' in window) {
this._io = new IntersectionObserver(function (entries) {
if ((self.props.headingScramble ?? true) === false) return;
if (!self.state || self.state.team !== 'red') return;
var prev = (self.state && self.state.scrStart) || {}, add = {}, any = false;
entries.forEach(function (en) {
var k = en.target.getAttribute('data-scr');
if (en.isIntersecting && k && !prev[k] && !add[k]) { add[k] = Date.now(); any = true; }
});
if (any) self.setState({ scrStart: Object.assign({}, prev, add) });
}, { threshold: 0.6 });
this.observe();
}
}
observe() {
var self = this;
if (!this._io) return;
this._io.disconnect();
document.querySelectorAll('[data-scr]').forEach(function (el) { self._io.observe(el); });
}
componentDidUpdate(pp, ps) {
var t0 = (ps && ps.team) || 'blue', t1 = (this.state && this.state.team) || 'blue';
if (ps && !ps.incBuilt && this.state && this.state.incBuilt && this.state.hlDet) { var t2 = this.state.hlDet; this.later(function () { var el = document.getElementById('det-' + t2.replace(/\./g, '-')); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80); }
var h0 = ((ps && ps.redLog) || []).length > 0, h1 = ((this.state && this.state.redLog) || []).length > 0;
if (t0 !== t1 || h0 !== h1) { this.observe(); this._onScroll(); }
}
ids() { var st = this.state || {}; if (st.team === 'red') return ['top', 'operations', 'engagements', 'training', 'sandbox', 'contact']; return (st.redLog || []).length ? ['top', 'incident', 'disciplines', 'console', 'coverage', 'contact'] : ['top', 'disciplines', 'console', 'coverage', 'contact']; }
startSwitch(to) {
var st = this.state || {};
if (st.sw) return;
var self = this;
var red = to === 'red';
var cmd = red ? 'sudo ./switch-team --to red --scope authorized-lab' : 'sudo ./switch-team --to blue --restore-defenses';
var out = red
? [{ t: '[*] verifying rules of engagement ......... ok', c: '#B5B5B5' }, { t: '[*] loading adversary emulation profile ... ok', c: '#B5B5B5' }, { t: '[!] blue team telemetry stays on. nothing here is stealthy.', c: '#D46A6A' }]
: [{ t: '[*] rotating credentials ................. ok', c: '#B5B5B5' }, { t: '[*] re-enabling detections ............... ok', c: '#B5B5B5' }, { t: '[+] shields up.', c: '#7AA7FF' }];
this.setState({ sw: { to: to, cmd: cmd, out: out, n: 0, shown: 0, phase: 'type', prog: 0 } });
var iv = setInterval(function () {
var w = self.state.sw; if (!w) { clearInterval(iv); return; }
if (w.phase === 'type') {
var n = w.n + 1 + (Math.random() < 0.3 ? 1 : 0);
if (n >= w.cmd.length) self.setState({ sw: Object.assign({}, w, { n: w.cmd.length, phase: 'out' }) });
else self.setState({ sw: Object.assign({}, w, { n: n }) });
} else if (w.phase === 'out') {
if (!w._wait) { self.setState({ sw: Object.assign({}, w, { _wait: 7 }) }); return; }
if (w._wait > 1) { self.setState({ sw: Object.assign({}, w, { _wait: w._wait - 1 }) }); return; }
if (w.shown < w.out.length) self.setState({ sw: Object.assign({}, w, { shown: w.shown + 1, _wait: 7 }) });
else {
clearInterval(iv);
self.setState({ sw: Object.assign({}, w, { phase: 'prompt' }) });
self.later(function () { var b = document.querySelector('.engage'); if (b) b.focus(); }, 60);
}
}
}, 38);
this._timers.push(iv);
}
engage() {
var self = this, w = this.state && this.state.sw;
if (!w || w.phase !== 'prompt') return;
this.setState({ sw: Object.assign({}, w, { phase: 'load', prog: 0 }) });
var start = Date.now(), dur = 850;
var iv = setInterval(function () {
var cur = self.state.sw; if (!cur) { clearInterval(iv); return; }
var p = Math.min(1, (Date.now() - start) / dur);
self.setState({ sw: Object.assign({}, cur, { prog: Math.round(p * 100) }) });
if (p >= 1) {
clearInterval(iv);
self.later(function () {
var toBlueWithLogs = cur.to === 'blue' && ((self.state && self.state.redLog) || []).length > 0;
self.setState({ team: cur.to, sw: null, ctx: null, act: 0, scrStart: {}, incToast: toBlueWithLogs });
if (toBlueWithLogs) self.later(function () { self.setState({ incToast: false }); }, 10000);
window.scrollTo(0, 0);
}, 180);
}
}, 30);
this._timers.push(iv);
}
cancelSwitch() { var w = this.state && this.state.sw; if (w && w.phase !== 'load') this.setState({ sw: null }); }
componentWillUnmount() {
document.removeEventListener('keydown', this._kd);
clearInterval(this._tick);
clearInterval(this._scrIv);
window.removeEventListener('scroll', this._onScroll);
if (this._io) this._io.disconnect();
(this._timers || []).forEach(function (t) { clearTimeout(t); clearInterval(t); });
}
later(fn, ms) { var t = setTimeout(fn, ms); this._timers.push(t); return t; }
hit() {
if ((this.props.enumAlert ?? true) === false || this._fired) return;
var now = Date.now();
this._hits = (this._hits || []).filter(function (t) { return now - t < 6000; });
this._hits.push(now);
if (this._hits.length >= 10) {
this._fired = true;
var self = this;
this.setState({ alert: true, hitCount: this._hits.length });
this.later(function () { self.setState({ alert: false }); }, 8000);
}
}
renderVals() {
var self = this;
var st = this.state || {};
var vis = (function () {
var d = st.visitor, ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
var br = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Unknown browser';
var os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'unknown OS';
var wait = !d, bad = d && (d.failed || !d.ip);
return {
ip: wait ? 'looking up...' : bad ? 'unavailable' : d.ip,
net: wait ? 'looking up...' : bad ? 'unavailable' : ((d.asn ? 'AS' + d.asn + ' ' : '') + (d.org || '') + (d.country ? ' (' + d.country + ')' : '')).trim() || 'unknown network',
client: br + ' on ' + os
};
})();

var pos = st.pos != null ? st.pos : 0;
var zi = pos < 34 ? 0 : (pos < 67 ? 1 : 2);
var zones = [
{ tag: 'SECURITY ENGINEERING', word: 'Engineer.', line: 'Pipelines, tooling and automation that make the defensive stack work as one system.', cap: 'selected builds - hover the bars to declassify', items: [
{ k: 'pipeline', t: 'PowerShell script block logging pipeline - routed Event ID 4104 into the SIEM to close a gap in', r: 'endpoint visibility' },
{ k: 'automation', t: 'SOAR auto-close workflow for low-severity PUP detections - removes ~20 alerts a day, saving', r: '~5 analyst-hours daily' },
{ k: 'reporting', t: 'Vulnerability management dashboards - used by', r: '22 agency IT teams + risk managers' } ] },
{ tag: 'DETECTION ENGINEERING', word: 'Detect.', line: 'Analytics written, tested and tuned like code. Below is this visit, the way a detection would see it.', cap: 'this visit, as a log event', items: [
{ k: 'src_ip', t: vis.ip },
{ k: 'network', t: vis.net },
{ k: 'client', t: vis.client } ] },
{ tag: 'GOVERNANCE, RISK, COMPLIANCE', word: 'Govern.', line: 'Every build and every detection traced back to the control it satisfies and the risk it reduces.', cap: 'frameworks mapped', items: [
{ k: 'NIST CSF', t: '10 projects mapped to NIST CSF 2.0 -', r: '21 outcomes across 5 functions', href: '/control-mapping.html#nist' },
{ k: 'CIS v8', t: '10 projects mapped to CIS Controls v8 -', r: '14 safeguards in 6 controls', href: '/control-mapping.html#cis' },
{ k: 'advisory', t: 'Sample out-of-band advisory (Zerologon, rebuilt from public sources) - the format I distribute to', r: '22 agencies', href: '/samples/oob-advisory-sample.html' } ] }
];
var stops = ['Engineer', 'Detect', 'Govern'].map(function (l, i) {
return { label: l, cls: 'stop' + (i === zi ? ' on' : ''), go: function () { self.hit(); self.setState({ pos: i * 50, ctx: 'zone' }); } };
});

var sel = st.sel || 'work';
var qs = {
work: { label: 'work', text: 'Projects\n| where discipline in ("engineering", "detection", "grc")\n| take 3', h1: 'name', h2: 'discipline', h3: 'stack', note: '', rows: [
{ a: 'Script block logging pipeline', b: 'engineering', c: 'Cribl Stream, Sentinel' },
{ a: 'Deception detection layer', b: 'detection', c: 'KQL, custom IOAs, SOAR' },
{ a: 'Control mapping - 10 projects', b: 'grc', c: 'NIST CSF 2.0, CIS v8' } ] },
detections: { label: 'detections', text: 'Detections\n| project name, tactic, status\n| order by published desc', h1: 'name', h2: 'tactic', h3: 'status', note: '', rows: [
{ a: 'Encoded / obfuscated PowerShell (4104, scored)', b: 'Execution', c: 'in development' },
{ a: 'Honey account sign-in or enumeration', b: 'Credential Access', c: 'production' },
{ a: 'Composite RDP risk score', b: 'Lateral Movement', c: 'production' } ] },
controls: { label: 'controls', text: 'Controls\n| summarize evidence = count() by framework, control', h1: 'framework', h2: 'control', h3: 'evidence', note: '', rows: [
{ a: 'NIST CSF 2.0', b: 'DE.CM - Continuous Monitoring', c: '4104 pipeline, deception layer, RDP risk scoring' },
{ a: 'CIS Controls v8', b: '8 - Audit Log Management', c: '4104 pipeline (8.2, 8.8, 8.9)' },
{ a: 'CIS Controls v8', b: '7 - Continuous Vulnerability Management', c: 'VM dashboards, OOB advisories' } ] },
you: { label: 'you', text: 'Visitors\n| where session == "this one"\n| project src_ip, network, client', h1: 'src_ip', h2: 'network', h3: 'client', note: 'nothing is stored - this is only what your browser sent to load the page', rows: [
{ a: vis.ip, b: vis.net, c: vis.client } ] }
};
var chips = ['work', 'detections', 'controls', 'you'].map(function (k) {
return { label: qs[k].label, cls: 'chip' + (k === sel ? ' on' : ''), go: function () { self.hit(); self.setState({ sel: k, qf: !st.qf, ctx: 'q' }); } };
});

var pick = st.pick || 'Execution';
var filled = {
'Execution': { eng: 'PowerShell script block logging (4104) routed into the SIEM to close an endpoint visibility gap', det: 'Scored analytic for encoded and obfuscated PowerShell in script block logs (in development)', gov: 'NIST CSF 2.0 DE.CM - Continuous Monitoring' },
'Credential Access': { eng: 'Identity threat protection on the domain controllers, plus AD honey accounts and a honey computer as tripwires', det: 'Alert on any sign-in or lookup touching AD honey accounts, with automated containment', gov: 'NIST CSF 2.0 PR.AA - Identity Management, Authentication and Access Control' },
'Lateral Movement': { eng: 'Tune and maintain Windows logon events (4624 / 4625) from servers and workstations', det: 'Composite risk score that ranks remote desktop sessions for review', gov: 'NIST CSF 2.0 DE.AE - Adverse Event Analysis' },
'Reconnaissance': { eng: 'Network connection telemetry queried in the SIEM', det: 'KQL detection for one source probing many ports or hosts in a short window (Nmap-style scanning)', gov: 'NIST CSF 2.0 DE.CM - Continuous Monitoring' },
'Persistence': { eng: 'Scheduled task creation telemetry from user devices (in development)', det: 'Alert when a new scheduled task is set to repeat on a short interval on a user device (in development)', gov: 'NIST CSF 2.0 DE.CM - Continuous Monitoring' },
'Defense Evasion': { eng: 'Security setting change events collected from every endpoint', det: 'Alert when Windows Defender Firewall or other built-in protections are changed, or the EDR sensor is tampered with', gov: 'NIST CSF 2.0 PR.PS - Platform Security' },
'Command and Control': { eng: 'SOC-managed firewall block list and web gateway policy fed by threat intelligence', det: 'Alert on repeated attempts to reach a known-malicious domain within a short time window', gov: 'NIST CSF 2.0 DE.AE - Adverse Event Analysis' },
'Exfiltration': { eng: 'SOAR workflow that raises a detection and notifies the team automatically', det: 'Fires when data written to USB storage exceeds a set volume within a set timeframe', gov: 'NIST CSF 2.0 PR.DS - Data Security' },
'Resource Development': { eng: 'Tune and maintain a lookalike-domain watchlist for the organization\'s domains', det: 'Alert when anyone browses to, or receives mail from, a lookalike domain', gov: 'NIST CSF 2.0 ID.RA - Risk Assessment' },
'Initial Access': { eng: 'Tune and maintain identity provider sign-in and audit logs in the SIEM', det: 'MFA fatigue (repeated denied pushes, then an approval) and sign-ins from new countries or impossible travel', gov: 'NIST CSF 2.0 PR.AA - Identity Management, Authentication and Access Control' },
'Privilege Escalation': { eng: 'Tune and maintain group-change events from domain controllers and endpoints', det: 'Additions to Domain Admins, Enterprise Admins or local Administrators outside approved changes', gov: 'NIST CSF 2.0 PR.AA - Identity Management, Authentication and Access Control' },
'Discovery': { eng: 'Tune and maintain script block and EDR process telemetry', det: 'Burst of distinct discovery commands from one host within 10 minutes, tied to the honey computer', gov: 'NIST CSF 2.0 DE.AE - Adverse Event Analysis' },
'Collection': { eng: 'Tune and maintain mail audit and endpoint process logs', det: 'New inbox rules that forward mail externally or hide it, and password-protected archives created before large transfers', gov: 'NIST CSF 2.0 DE.CM - Continuous Monitoring' },
'Impact': { eng: 'On-demand EDR sweep of every device in a selected device group', det: 'Finds potentially unwanted programs and other indicators of compromise and raises a detection per device', gov: 'NIST CSF 2.0 RS.MI - Incident Mitigation' }
};
var empty = { eng: 'Not covered yet - on the roadmap', det: 'Not covered yet - on the roadmap', gov: 'Gap identified and tracked' };
var names = ['Reconnaissance', 'Resource Development', 'Initial Access', 'Execution', 'Persistence', 'Privilege Escalation', 'Defense Evasion', 'Credential Access', 'Discovery', 'Lateral Movement', 'Collection', 'Command and Control', 'Exfiltration', 'Impact'];
var tiles = names.map(function (n) {
return { name: n, cls: 'tile' + (filled[n] ? ' has' : '') + (n === pick ? ' sel' : ''), go: function () { self.hit(); self.setState({ pick: n, flip: !st.flip, ctx: 'pick' }); } };
});
var d = filled[pick] || empty;

var P = this.props;
var isRed = (this.state && this.state.team) === 'red';
var rainOn = P.rain ?? true, spotOn = P.spotlight ?? true, scanOn = P.scanLine ?? true, grainOn = P.grainGlow ?? true, tickOn = P.ticker ?? true, follow = P.rainFollows ?? true;
var rainAmt = P.rainOpacity ?? 0.16;
var seed = 7;
function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

var pools = {
base: ['{', '}', '"TimeGenerated": "2026-12-03T19:42:07Z",', '"EventID": 4104,', '"Computer": "WS-0142",', '"Tactic": "Execution",', '"SrcIp": "198.51.100.23",', '"DstPort": 443,', '"Action": "blocked",', '"Severity": "Medium",', '"Process": "powershell.exe",', '"LogonType": 3,', '"Sensor": "falcon",', '"Pipeline": "cribl/4104-trim",', '"Confidence": 82,', '"Framework": "NIST CSF DE.CM",'],
eng: ['{', '}', '"Pipeline": "cribl/4104-trim",', '"Route": "sentinel",', '"DroppedFields": 14,', '"BytesIn": 18234,', '"BytesOut": 6120,', '"Workflow": "fusion/host-contain",', '"Trigger": "detection.high",', '"Schedule": "*/5 * * * *",', '"Dashboard": "tanium/vuln-trends",', '"Agencies": 12,', '"Status": "healthy",', '"Latency_ms": 41,'],
det: ['{', '}', '"EventID": 4104,', '"EventID": 4625,', '"Technique": "T1059.001",', '"ParentProcess": "winword.exe",', '"ScriptBlockText": "IEX (New-Object ...",', '"Status": "0xC000006D",', '"Severity": "High",', '"Rule": "encoded-powershell",', '"Disposition": "quarantine",', '"Honeytoken": "triggered",', '"TruePositive": true,'],
gov: ['{', '}', '"Framework": "NIST CSF 2.0",', '"Control": "DE.CM-01",', '"Control": "PR.AA-05",', '"Benchmark": "CIS v8 8.2",', '"Evidence": "linked",', '"Risk": "reduced",', '"Advisory": "OOB-2026-XXX",', '"CVE": "CVE-2026-XXXX",', '"Patch": "deployed",', '"Owner": "SOC",', '"Review": "quarterly",'],
you: ['{', '}', '"src_ip": "203.0.113.42",', '"UserAgent": "Mozilla/5.0 ...",', '"Asn": "AS64500",', '"Tls": "1.3",', '"Path": "/",', '"Referrer": "linkedin.com",', '"Stored": false,', '"Session": "this one",']
};
var headsBy = {
base: ['"Severity": "High"', '"EventID": 4104', '"Action": "blocked"', '"Alert": true'],
eng: ['"Status": "healthy"', '"Route": "sentinel"', '"Workflow": "ran"'],
det: ['"Severity": "High"', '"Alert": true', '"TruePositive": true'],
gov: ['"Control": "met"', '"Risk": "reduced"', '"Patch": "deployed"'],
you: ['"src_ip": "you"', '"Stored": false']
};
var tech = { 'Reconnaissance': ['T1595', 'T1592'], 'Resource Development': ['T1583', 'T1588'], 'Initial Access': ['T1566', 'T1190'], 'Execution': ['T1059', 'T1204'], 'Persistence': ['T1547', 'T1053'], 'Privilege Escalation': ['T1068', 'T1548'], 'Defense Evasion': ['T1027', 'T1070'], 'Credential Access': ['T1003', 'T1110'], 'Discovery': ['T1087', 'T1046'], 'Lateral Movement': ['T1021', 'T1570'], 'Collection': ['T1005', 'T1114'], 'Command and Control': ['T1071', 'T1105'], 'Exfiltration': ['T1041', 'T1567'], 'Impact': ['T1486', 'T1490'] };
var curPick = st.pick || 'Execution';
var tp = tech[curPick];
pools.red = ['#!/bin/bash', '$ nmap -sC -sV <target>', '$ whoami && id', '$ sudo -l', '$ uname -a', '$ cat /etc/os-release', '$ ss -tulpn', '$ ip a', '$ gobuster dir -u <url> -w <wordlist>', '$ ffuf -u <url>/FUZZ -w <wordlist>', '$ hydra -L users.txt -P <list> <svc>://<host>', '$ hashcat -m 1000 hashes.txt <wordlist>', '$ john --wordlist=<list> hashes', '$ crackmapexec smb <subnet> -u <user>', '$ bloodhound-python -d <lab.local> ...', '$ kerbrute userenum -d <lab.local> users.txt', '$ impacket-secretsdump [REDACTED]', '$ evil-winrm -i <host> -u <user> [REDACTED]', '$ responder -I <iface> ...', '$ chisel client <pivot> [REDACTED]', '$ ssh -L <port>:<internal>:<port> <pivot>', '$ sqlmap -u "<url>?id=1" --batch', '$ msfconsole -q', 'msf6 > search <cve>', 'msf6 > use [REDACTED]', 'meterpreter > sysinfo', 'PS> Invoke-AtomicTest T1059.001', 'PS> whoami /priv', 'PS> Get-ADUser -Filter * | select Name', '# --- payload redacted ---', '# scope: authorized lab only', 'for h in $(cat hosts.txt); do ...; done'];
(st.term || []).slice(-6).forEach(function (r) { pools.red.push((r.sh === 'ps' ? 'PS> ' : r.sh === 'cmd' ? 'C:\\> ' : '$ ') + r.cmd); pools.red.push((r.sh === 'ps' ? 'PS> ' : r.sh === 'cmd' ? 'C:\\> ' : '$ ') + r.cmd); });
headsBy.red = ['[+] objective met (lab)', '[!] detected by blue', '[*] scope: authorized', '[+] report filed', '[!] alert fired: T1059'];
pools.pick = ['{', '}', '"Tactic": "' + curPick + '",', '"Technique": "' + tp[0] + '",', '"Technique": "' + tp[1] + '",', '"Detected": true,', '"Coverage": "mapped",', '"Severity": "High",', '"Detection": "active",'];
headsBy.pick = ['"Tactic": "' + curPick + '"', '"Technique": "' + tp[0] + '"'];

var key = isRed ? 'red' : 'base';
if (!isRed) headsBy.base = ['"Action": "blocked"', '"Contained": true', '"Severity": "High"', '"Alert": "triaged"'];
if (!isRed && follow && st.ctx === 'zone') { var z = (st.pos != null ? st.pos : 0); key = z < 34 ? 'eng' : (z < 67 ? 'det' : 'gov'); }
if (!isRed && follow && st.ctx === 'q') { key = ({ work: 'eng', detections: 'det', controls: 'gov', you: 'you' })[st.sel || 'work']; }
if (!isRed && follow && st.ctx === 'pick') key = 'pick';
var pool = pools[key], heads = headsBy[key];

var rain = [];
var N = 12;
for (var i = 0; i < N; i++) {
var n = 10 + Math.floor(rnd() * 10);
var lines = [];
for (var j = 0; j < n; j++) lines.push({ t: pool[Math.floor(rnd() * pool.length)] });
var dur = 16 + rnd() * 18;
rain.push({
x: ((i + 0.15 + rnd() * 0.5) / N * 100).toFixed(2) + '%',
d: dur.toFixed(1) + 's',
dl: (-rnd() * dur).toFixed(1) + 's',
o: (rainAmt * (0.55 + rnd() * 0.9)).toFixed(3),
lines: lines,
head: heads[Math.floor(rnd() * heads.length)]
});
}

var ev = st.ev || 1284302;
var cyc = ['inA', 'inB', 'inC'];
var RESUME_URL = isRed ? '' : (P.resumeBlue ?? '/Julius_Davis-Hochstein_Resume_Blue_Team.pdf');
var vals = {
isBlue: !isRed, isRed: isRed,
navLinks: isRed
? [{ href: '#operations', label: 'Operations' }, { href: '#engagements', label: 'Engagements' }, { href: '#training', label: 'Training' }, { href: '#contact', label: 'Contact' }]
: [{ href: '#disciplines', label: 'Disciplines' }, { href: '#console', label: 'Console' }, { href: '#coverage', label: 'Coverage' }, { href: '#contact', label: 'Contact' }],
cover: isRed
? { tag: 'RED TEAM / LABS / PURPLE TEAM', line: 'The other side of the console, still being built. I study attacker techniques in labs and coursework so the detections I build on the blue side are tested against how attacks actually work.', work: '#operations' }
: { tag: 'SECURITY ENGINEERING / DETECTION / GRC', line: 'Senior Cybersecurity Operations Analyst. I build the pipelines, detections and automation that keep a multi-agency SOC running, and map every piece of it back to the controls it satisfies.', work: '#disciplines' },
redOps: [
{ k: 'DECEPTION', title: 'Honey accounts and a honey computer', body: 'Designed the tripwires from the attacker\'s point of view: which accounts and hosts an intruder enumerates first, and how to make that first lookup the alarm.', tags: ['honeytokens', 'T1087', 'T1110', 'T1018'], st: 'ACTIVE' },
{ k: 'COURSEWORK', title: 'Offensive security labs', body: 'Hands-on labs covering reconnaissance, exploitation, privilege escalation, reporting and purple team remediation in isolated environments, completed for my B.S. in Cybersecurity and Information Assurance.', tags: ['lab only', 'recon', 'privilege escalation', 'reporting', 'purple team'], st: 'ACTIVE' },
{ k: 'CTF / LABS', title: 'Hack The Box', body: 'Working through machines and challenges, rank still climbing. Write-ups for retired boxes will land here.', tags: ['Hack The Box', 'write-ups soon'], st: 'ACTIVE' },
{ k: 'PURPLE TEAM', title: 'Attack my own detections', body: 'Harmless obfuscation test cases written to prove my PowerShell 4104 detection fires - the first attack-then-detect loop.', tags: ['T1027', 'T1059.001', '4104'], st: 'BUILDING' },
{ k: 'HOME LAB', title: 'Active Directory attack lab', body: 'Next up: a small domain with endpoints and logging, to practice attack paths and watch what each one looks like from the SIEM.', tags: ['Active Directory', 'logging'], st: 'BUILDING' },
{ k: 'ADVERSARY EMULATION', title: 'Atomic Red Team runs', body: 'Planned: run documented ATT&CK tests in the home lab and score which ones my detections catch, miss or alert on late.', tags: ['Atomic Red Team', 'ATT&CK'], st: 'BUILDING' }
].map(function (o) { var b = o.st === 'BUILDING'; return Object.assign({}, o, { cls: 'panel op' + (b ? ' bld' : ''), stCls: 'opst ' + (b ? 'bl' : 'on') }); }),
redLog: [
{ d: 'in progress', o: 'Run the 4104 obfuscation test cases against my own detection', t: 'T1027 / T1059.001', r: 'expected: alert' },
{ d: 'queued', o: 'Enumerate AD from a lab host and confirm the honey accounts trip', t: 'T1087.002', r: 'expected: alert + containment' },
{ d: 'queued', o: 'Atomic Red Team pass across the home lab', t: 'multiple', r: 'measure caught / missed' },
{ d: 'ongoing', o: 'Hack The Box machines - write-ups after retirement', t: 'varies', r: 'notes feed new detections' }
],
redTraining: ['CompTIA Pentest+', 'Hack The Box - rank climbing', 'Offensive security labs - B.S. Cybersecurity', 'Next: home lab + Atomic Red Team'],
swOn: !!st.sw,
sw: (function () {
var w = st.sw; if (!w) return { typed: '', lines: [], acc: '#D46A6A', glow: 'rgba(212,106,106,.2)', title: '', typing: false, prompt: false, loading: false, prog: '0%', ask: '', loadText: '' };
var red = w.to === 'red';
return {
title: red ? 'blue -> red' : 'red -> blue',
acc: red ? '#D46A6A' : '#5B9DFF', glow: red ? 'rgba(212,106,106,.2)' : 'rgba(91,157,255,.25)',
typed: w.cmd.slice(0, w.n), typing: w.phase === 'type',
lines: w.out.slice(0, w.shown),
prompt: w.phase === 'prompt', ask: red ? 'press ENTER to engage red team ' : 'press ENTER to return to blue team ',
loading: w.phase === 'load', loadText: red ? 'engaging red team ... ' + w.prog + '%' : 'restoring blue team ... ' + w.prog + '%', prog: w.prog + '%'
};
})(),
engage: function () { self.engage(); },
cancelSwitch: function () { self.cancelSwitch(); },
shellTabs: [['bash', 'bash'], ['ps', 'PowerShell'], ['cmd', 'cmd']].map(function (x) { return { label: x[1], cls: 'shtab' + ((st.termShell || 'bash') === x[0] ? ' on' : ''), go: function () { self.setState({ termShell: x[0] }); self.later(function () { var el = document.getElementById('cmdin'); if (el) el.focus({ preventScroll: true }); }, 30); } }; }),
prompt: self.promptFor(st.termShell || 'bash'),
logCount: (st.redLog || []).length,
termLines: (function () {
var L = [], nm = { bash: 'bash', ps: 'PowerShell', cmd: 'cmd' };
var SUG = self.suggFor;
if (!(st.term || []).length) {
L.push({ cls: 'tl t-dim', t: 'sandbox ready - nothing you type is executed.' });
L.push({ cls: 'tl t-dim', t: 'pick a shell, type a command (or help), press enter.' });
}
(st.term || []).forEach(function (run) {
L.push({ cls: 'tl t-echo', t: self.promptFor(run.sh) + ' ' + run.cmd });
run.res.forEach(function (r) {
if (r.help) { L.push({ cls: 'tl t-dim', t: 'examples for ' + nm[run.sh] + ':' }); SUG(run.sh).forEach(function (x) { L.push({ cls: 'tl t-dim', t: '  ' + x }); }); L.push({ cls: 'tl t-dim', t: '  clear - wipe this screen' }); return; }
if (!r.ok) { L.push({ cls: 'tl t-err', t: r.msg }); return; }
if (r.combo) { L.push({ cls: 'tl t-' + r.sev, t: '! pattern: ' + r.d }); L.push({ cls: 'tl t-tech', t: '  used for: ' + r.ta + ' - ' + r.t + ' ' + r.tn }); L.push({ cls: 'tl t-' + r.sev, t: '  [' + r.sev.toUpperCase() + '] logged to lab telemetry' }); return; }
var pre = run.res.length > 1 ? '[' + r.seg.split(/\s+/)[0] + '] ' : '';
L.push({ cls: 'tl t-ok', t: '\u2713 ' + pre + 'valid ' + nm[run.sh] + ' - ' + r.d });
if (r.t && !r.benign) {
L.push({ cls: 'tl t-tech', t: '  used for: ' + r.ta + ' - ' + r.t + ' ' + r.tn });
L.push({ cls: 'tl t-' + r.sev, t: '  [' + r.sev.toUpperCase() + '] logged to lab telemetry' });
}
});
});
return L.reverse().map(function (x, i) { return { cls: x.cls, t: x.t, k: i }; });
})(),
sugg: self.suggFor(st.termShell || 'bash').map(function (t) { return { t: t, go: function () { self.runCmd(t); } }; }),
cmdKey: function (e) {
var el = e.target;
if (e.key === 'Enter') { e.preventDefault(); var v = el.value; el.value = ''; self.runCmd(v); }
else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
var h = st.cmdHist || []; if (!h.length) return;
e.preventDefault();
var i = self._hi == null ? h.length : self._hi;
i = e.key === 'ArrowUp' ? Math.max(0, i - 1) : Math.min(h.length, i + 1);
self._hi = i; el.value = h[i] || '';
}
},
runBtn: function () { var el = document.getElementById('cmdin'); if (!el) return; var v = el.value; el.value = ''; self.runCmd(v); },
hasInc: !isRed && (st.redLog || []).length > 0,
incOpen: !!st.incOpen,
incBuilding: !!st.incStart && !st.incBuilt,
incBuilt: !!st.incBuilt,
incToast: !isRed && !!st.incToast,
inc: (function () {
var log = st.redLog || [], R = self.sevRank.bind(self);
var lab = function (sv) { return ({ info: 'INFO', low: 'LOW', med: 'MED', high: 'HIGH', crit: 'CRIT' })[sv] || 'INFO'; };
var max = log.reduce(function (m, e) { return R(e.sev) > R(m) ? e.sev : m; }, 'info');
var hosts = []; log.forEach(function (e) { if (hosts.indexOf(e.host) < 0) hosts.push(e.host); });
var pad = function (n) { return ('000' + n).slice(-4); };
var groups = {}, order = [];
log.forEach(function (e, idx) {
var aid = 'ALR-' + pad(idx + 1);
var g = groups[e.t];
if (!g) { g = groups[e.t] = { t: e.t, tn: e.tn, ta: e.ta, sev: e.sev, n: 0, kw: [], rem: [], sh: [], aids: [], trig: [] }; order.push(e.t); }
g.aids.push(aid); if (g.trig.length < 3) g.trig.push({ aid: aid, host: e.host, cmd: e.cmd });
g.n++; if (R(e.sev) > R(g.sev)) g.sev = e.sev;
(e.kw || []).forEach(function (k) { if (g.kw.indexOf(k) < 0) g.kw.push(k); });
(e.rem || []).forEach(function (k) { if (g.rem.indexOf(k) < 0) g.rem.push(k); });
if (g.sh.indexOf(e.sh) < 0) g.sh.push(e.sh);
});
var q = function (k) { return k.indexOf('\\') >= 0 ? '@"' + k.replace(/"/g, '""') + '"' : '"' + k.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; };
var dets = order.map(function (t) { return groups[t]; }).sort(function (a, b) { return R(b.sev) - R(a.sev); }).map(function (g) {
var lines = [];
if (g.sh.indexOf('ps') >= 0) lines.push('// PowerShell: also alert on script block logging (Event ID 4104) for the same strings');
lines.push('DeviceProcessEvents');
lines.push('| where Timestamp > ago(24h)');
lines.push('| where ProcessCommandLine has_any (' + g.kw.slice(0, 6).map(q).join(', ') + ')');
lines.push('| summarize Events = count(), FirstSeen = min(Timestamp), LastSeen = max(Timestamp)');
lines.push('    by DeviceName, AccountName, ProcessCommandLine');
lines.push('| order by LastSeen desc');
var src = g.sh.map(function (x) { return x === 'ps' ? 'EDR process telemetry + PowerShell script block logging (4104)' : x === 'cmd' ? 'EDR process telemetry / Windows process creation (4688)' : 'EDR process telemetry (Linux) / auditd / syslog'; }).join(' + ');
var logic = 'Alert when a process command line contains any of: ' + g.kw.slice(0, 6).join(', ') + (g.n > 1 ? ' (seen ' + g.n + 'x - consider a threshold per host per hour)' : '');
return { logic: logic, id: 'DET-' + g.t, anchor: 'det-' + g.t.replace(/\./g, '-'), cls: 'panel det' + (st.hlDet === g.t ? ' hl' : ''), covers: g.aids.length > 4 ? g.aids.slice(0, 4).join(', ') + ' +' + (g.aids.length - 4) : g.aids.join(', '), trig: g.trig, name: g.tn, meta: g.t + ' - ' + g.ta + ' - seen ' + g.n + 'x', src: src, kql: lines.join('\n'), rem: g.rem.slice(0, 3), sevCls: 'sevp s-' + g.sev, sevLab: lab(g.sev) };
});
var tac = []; log.forEach(function (e) { if (tac.indexOf(e.ta) < 0) tac.push(e.ta); });
var TO = self.tacticOrder(); tac.sort(function (a, b) { return TO.indexOf(a) - TO.indexOf(b); });
var plan = ['Triage: confirm the activity matches the authorized red team session (this site\'s lab sandbox) before escalating.'];
if (R(max) >= 3) plan.push('Contain: isolate ' + hosts.join(' and ') + ' from the network with your EDR until triage is complete.');
if (tac.indexOf('Credential Access') >= 0) plan.push('Credentials: reset redteam-op and every account it could have touched.');
if (tac.indexOf('Persistence') >= 0) plan.push('Eradicate: remove any tasks, keys or accounts created and confirm they did not spread.');
if (tac.indexOf('Defense Evasion') >= 0) plan.push('Restore: re-enable any security control that was changed and verify tamper protection.');
plan.push('Hunt: run each query above across the environment for the last 30 days.');
plan.push('Detect: promote the queries to analytics rules mapped to ' + order.slice(0, 4).join(', ') + (order.length > 4 ? ' and more' : '') + ', then tune after 7 days.');
plan.push('Report: if any technique shows up outside the lab, issue an advisory to the affected departments/agencies.');
var stepTexts = ['correlating events ...', 'mapping to MITRE ATT&CK ...', 'writing KQL analytics ...', 'drafting remediation ...'];
var el = st.incStart ? Math.min(1, (Date.now() - st.incStart) / 1600) : 0;
return {
id: '2026-' + String(1000 + log.length).slice(1), count: log.length, techCount: order.length, hosts: hosts.join(', '),
sevCls: 'sevp s-' + max, sevLab: lab(max),
logsLabel: st.incOpen ? 'Hide logs' : 'View logs',
buildLabel: st.incBuilt ? 'Rebuild detections' : 'Build detections',
rows: log.map(function (e, idx) { return Object.assign({}, e, { aid: 'ALR-' + pad(idx + 1) }); }).reverse().map(function (e) { return { aid: e.aid, go: function () { self.focusDet(e.t); }, ts: e.ts, host: e.host, sh: e.sh, cmd: e.cmd, t: e.t, tn: e.tn, sevCls: 'sevp s-' + e.sev, sevLab: lab(e.sev) }; }),
dets: dets, detCount: dets.length,
chain: tac.map(function (t, i) { return { t: t, arrow: i > 0 }; }),
plan: plan,
stepText: stepTexts[Math.min(3, Math.floor(el * 4))] + ' ' + Math.round(el * 100) + '%',
prog: Math.round(el * 100) + '%'
};
})(),
toggleLogs: function () { self.setState({ incOpen: !st.incOpen }); },
buildDet: function () { self.setState({ incStart: Date.now(), incBuilt: false }); },
clearSession: function () { self.setState({ hlDet: null, redLog: [], term: [], incOpen: false, incBuilt: false, incStart: null, incToast: false }); },
hideIncToast: function () { self.setState({ incToast: false }); },
viewLogs: function () { self.setState({ incToast: false, incOpen: true }); self.later(function () { var el = document.getElementById('incident'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); },
scanRed: scanOn && isRed,
resTeam: isRed ? 'red' : 'blue',
rootCls: isRed ? 'theme-night theme-red' : 'theme-day theme-blue',
crossOn: isRed && spotOn,
teamLabel: isRed ? 'red team' : 'blue team',
toggleTheme: function () { self.startSwitch(isRed ? 'blue' : 'red'); },
hd: (function () {
var o = {}, H = self.heads(), ss = st.scrStart || {}, now = Date.now(), cs = 'ABCDEF0123456789{}[]<>/#$%&*';
Object.keys(H).forEach(function (k) {
var t = ss[k], fin = H[k];
if (!t || now - t >= 700) { o[k] = fin; return; }
var rev = Math.floor((now - t) / 700 * fin.length);
o[k] = fin.split('').map(function (ch, i) { return (i < rev || ch === ' ') ? ch : cs[Math.floor(Math.random() * cs.length)]; }).join('');
});
return o;
})(),
railOn: P.severityRail ?? true,
railPct: (st.prog || 0) + '%',
railItems: (function () {
var ids = self.ids(), n = ids.length, act = st.act || 0;
var labs = n === 6 ? ['INFO', 'LOW', 'MED', 'ELEV', 'HIGH', 'CRIT'] : ['INFO', 'LOW', 'MED', 'HIGH', 'CRIT'];
var nm = { top: 'Cover', incident: 'Incident', disciplines: 'Disciplines', console: 'Console', coverage: 'Coverage', operations: 'Operations', engagements: 'Engagements', training: 'Training', sandbox: 'Terminal', contact: 'Contact' };
return ids.map(function (id, i) { return { lab: labs[i], href: '#' + id, top: (i / (n - 1) * 100).toFixed(2) + '%', aria: nm[id] + ' (' + labs[i] + ')', cls: i === act ? 'act' : (i < act ? 'done' : '') }; });
})(),
expOn: !!st.exp, expOk2: !isRed && (st.exp || 0) >= 2, expOk3: !isRed && (st.exp || 0) >= 3, expErr2: isRed && (st.exp || 0) >= 2, expErr3: isRed && (st.exp || 0) >= 3,
runResume: function (e) {
if (e && e.preventDefault) e.preventDefault();
if (st.exp) return;
self.setState({ exp: 1 });
self.later(function () { self.setState({ exp: 2 }); }, 450);
self.later(function () { self.setState({ exp: 3 }); if (RESUME_URL) window.open(RESUME_URL, '_blank', 'noopener'); }, 1050);
self.later(function () { self.setState({ exp: 0 }); }, isRed ? 4600 : 3200);
},
alertOn: !!st.alert, hitCount: st.hitCount || 10,
closeAlert: function () { self.setState({ alert: false }); },
keysOn: !!st.keysOpen,
openKeys: function () { self.setState({ keysOpen: true }); },
closeKeys: function () { self.setState({ keysOpen: false }); },
stop: function (e) { if (e && e.stopPropagation) e.stopPropagation(); },
keyList: [{ k: '/', d: 'Jump to the console / operations' }, { k: '1-4', d: 'Jump to a section' }, { k: 'T', d: 'Switch blue / red team' }, { k: 'R', d: 'Export this team\'s resume' }, { k: '?', d: 'Show this list' }, { k: '\u2191 \u2193', d: 'Command history (in the terminal)' }, { k: 'Esc', d: 'Close panels' }],
keys: function (e) {
var tg = e.target && e.target.tagName;
if (tg === 'TEXTAREA' || (tg === 'INPUT' && e.target.type !== 'range') || e.metaKey || e.ctrlKey || e.altKey) return;
var go = function (id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
var k = e.key;
if (st.sw && k !== 'Escape' && k !== 'Enter') return;
if (k === '/' && isRed) { e.preventDefault(); go('operations'); }
else if (k === '/') { e.preventDefault(); go('console'); self.later(function () { var c = document.querySelector('#console .chip'); if (c) c.focus({ preventScroll: true }); }, 400); }
else if (k === '?') { e.preventDefault(); self.setState({ keysOpen: !st.keysOpen }); }
else if (k === 'Escape') { self.cancelSwitch(); self.setState({ keysOpen: false, alert: false }); }
else if (k === 'Enter' && st.sw && st.sw.phase === 'prompt' && !(e.target.classList && e.target.classList.contains('engage'))) { e.preventDefault(); self.engage(); }
else if (k === '1' || k === '2' || k === '3' || k === '4') { go(self.ids()[Number(k)]); }
else if (k === 't' || k === 'T') { self.startSwitch(isRed ? 'blue' : 'red'); }
else if (k === 'r' || k === 'R') { vals.runResume(); }
},
deployed: '__DEPLOYED__', build: '__BUILD__',
rainOn: rainOn, rain: rain,
spotOn: spotOn, scanOn: scanOn, grainOn: grainOn, tickOn: tickOn,
evText: ev.toLocaleString('en-US'),
track: function (e) { if (!spotOn || !e.currentTarget) return; e.currentTarget.style.setProperty('--mx', e.clientX + 'px'); e.currentTarget.style.setProperty('--my', e.clientY + 'px'); },
zoneCls: cyc[zi], posPct: pos + '%',
qCls: (st.qf ? 'inA' : 'inB'),
pickCls: (st.flip ? 'inA' : 'inB'),
pos: pos, zone: zones[zi], stops: stops,
slide: function (e) { var v = Number(e.target.value), nz = v < 34 ? 0 : (v < 67 ? 1 : 2); if (nz !== zi) self.hit(); self.setState({ pos: v, ctx: 'zone' }); },
q: qs[sel], chips: chips,
tiles: tiles, sel: { name: pick, eng: d.eng, det: d.det, gov: d.gov }
};
return vals;
}
}

Site.prototype.render = function () {
const v = this.renderVals();
this._keysFn = v.keys;
return html`<div class=${v.rootCls} onMouseMove=${v.track} style="position: relative; min-height: 100vh; background: var(--bg); color: var(--fg); font-family: Inter, sans-serif">
${(v.grainOn) ? html`
<div class="bgl grain" aria-hidden="true"></div>
` : null}
${(v.spotOn) ? html`
<div class="bgl spot-dots" aria-hidden="true"></div>
${(v.isRed) ? html`<div class="bgl spot-glow" aria-hidden="true"></div>` : null}
` : null}
${(v.crossOn) ? html`
<div class="xh xh-v" aria-hidden="true"></div>
<div class="xh xh-h" aria-hidden="true"></div>
<div class="xh xh-r" aria-hidden="true"></div>
` : null}
${(v.scanRed) ? html`
<div class="bgl scan-grid" aria-hidden="true"></div>
<div class="scan-band" aria-hidden="true"></div>
<div class="scan-line" aria-hidden="true"></div>
` : null}
${(v.rainOn) ? html`
<div class="rain" aria-hidden="true">
${(v.rain || []).map((c, i1) => html`
<div class="rcol" style="left: ${c.x}; animation-duration: ${c.d}; animation-delay: ${c.dl}; opacity: ${c.o}">
${(c.lines || []).map((l, i2) => html`
<div>${l.t}</div>
`)}
<div class="rhead">${c.head}</div>
</div>
`)}
</div>
` : null}

${(v.railOn) ? html`
<nav class="rail" aria-label="Section progress">
<div class="rail-track"><div class="rail-fill" style="height: ${v.railPct}"></div></div>
${(v.railItems || []).map((r, i3) => html`
<a class=${r.cls} href=${r.href} style="top: ${r.top}" aria-label=${r.aria}><span class="rail-dot"></span><span class="rail-lab">${r.lab}</span></a>
`)}
</nav>
` : null}

${(v.expOn) ? html`
<div class="toast panel inA" role="status" style="left: 20px; bottom: 20px; width: min(380px, calc(100% - 40px))">
<div><span style="color: var(--acc)">></span> export resume --team ${v.resTeam} --format pdf</div>
${(v.expOk2) ? html`<div style="color: var(--fg3)">  rendering ........ ok</div>` : null}
${(v.expOk3) ? html`<div>  resume-${v.resTeam}-team.pdf <span style="color: var(--acc)">ready</span><span class="caret" aria-hidden="true"></span></div>` : null}
${(v.expErr2) ? html`<div style="color: var(--fg3)">  compiling payload ........ <span style="color: var(--acc)">FAILED</span></div>` : null}
${(v.expErr3) ? html`<div style="color: var(--acc)">  [!] ERR_BUILD_IN_PROGRESS: resume-red-team.pdf is still under construction</div><div style="color: var(--fg3)">  [*] check back after the next op - try the blue team side for now<span class="caret" aria-hidden="true"></span></div>` : null}
</div>
` : null}

${(v.alertOn) ? html`
<div class="toast panel inA" role="status" style="right: 20px; top: 76px; width: min(400px, calc(100% - 40px)); padding-right: 52px">
<button class="toast-x" onClick=${v.closeAlert} aria-label="Dismiss alert">×</button>
<div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px"><span class="sev">LOW</span><span style="font-family: Inter, sans-serif; font-weight: 500; font-size: 14px">Anomalous enumeration detected</span></div>
<div style="color: var(--fg3); font-size: 12px">src: 1 visitor - events: ${v.hitCount} in 6s</div>
<div style="color: var(--fg3); font-size: 12px">mapped: Discovery / T1087</div>
<div style="margin-top: 8px; font-size: 12px">analyst note: curiosity is not a crime :)</div>
</div>
` : null}

${(v.keysOn) ? html`
<div class="keys-back" onClick=${v.closeKeys}>
<div class="panel inA" role="dialog" aria-label="Keyboard shortcuts" onClick=${v.stop} style="position: relative; width: min(420px, 100%); box-sizing: border-box; border-radius: 14px; padding: 24px; display: flex; flex-direction: column; gap: 14px">
<button class="toast-x" onClick=${v.closeKeys} aria-label="Close shortcuts">×</button>
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)">KEYBOARD SHORTCUTS</div>
${(v.keyList || []).map((k, i4) => html`
<div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; font-size: 14px; color: var(--fg2)"><span>${k.d}</span><kbd>${k.k}</kbd></div>
`)}
</div>
</div>
` : null}

${(v.incToast) ? html`
<div class="toast panel inA" role="status" style="right: 20px; top: 76px; width: min(400px, calc(100% - 40px)); padding-right: 52px; z-index: 46">
<button class="toast-x" onClick=${v.hideIncToast} aria-label="Dismiss">×</button>
<div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px"><span class=${v.inc.sevCls}>${v.inc.sevLab}</span><span style="font-family: Inter, sans-serif; font-weight: 500; font-size: 14px">Red team activity detected</span></div>
<div style="color: var(--fg3); font-size: 12px">${v.inc.count} events captured from the red team session.</div>
<button class="cta primary" style="margin-top: 12px; min-height: 44px; padding: 0 18px; font-size: 13px" onClick=${v.viewLogs}>View logs</button>
</div>
` : null}

${(v.swOn) ? html`
<div class="term-back">
<div class="term inA" role="dialog" aria-label="Switch team" style="--tacc: ${v.sw.acc}; --tglow: ${v.sw.glow}">
<div class="term-bar" aria-hidden="true"><i></i><i></i><i></i><span style="margin-left: 10px">switch-team - ${v.sw.title}</span></div>
<div class="term-body">
<div><span style="color: ${v.sw.acc}">$</span> ${v.sw.typed}${(v.sw.typing) ? html`<span class="caret" aria-hidden="true"></span>` : null}</div>
${(v.sw.lines || []).map((ln, i5) => html`
<div style="color: ${ln.c}">${ln.t}</div>
`)}
${(v.sw.prompt) ? html`
<div style="margin-top: 10px; color: #B5B5B5">${v.sw.ask}<span class="caret" aria-hidden="true"></span></div>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
<button class="engage" onClick=${v.engage}>Enter ↵</button>
<button class="toast-x" style="position: static; width: auto; padding: 0 12px; margin-top: 14px; font: 400 12px 'JetBrains Mono', monospace" onClick=${v.cancelSwitch}>esc to abort</button>
</div>
` : null}
${(v.sw.loading) ? html`
<div style="margin-top: 10px; color: #B5B5B5">${v.sw.loadText}</div>
<div class="tbar"><div style="width: ${v.sw.prog}"></div></div>
` : null}
</div>
</div>
</div>
` : null}

<nav class="nav" style="position: sticky; top: 0; z-index: 10; background: var(--bg); border-bottom: 1px solid var(--line); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 16px; padding: 8px 40px">
${(v.isBlue) ? html`<div class="bluebanner" role="note">BLUE TEAM // DEFEND - DETECT - RESPOND // SOC ONLINE</div>` : null}
${(v.isRed) ? html`<div class="redbanner" role="note">RED TEAM // LABS AND COURSEWORK ONLY // STILL BUILDING // ALL ACTIVITY LOGGED</div>` : null}
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px">
<a href="#top" style="font: 500 14px 'JetBrains Mono', monospace; letter-spacing: .08em; color: var(--fg)">JULIUS DAVIS-HOCHSTEIN</a>
${(v.tickOn) ? html`
<div class="tick" role="status" aria-live="off"><span class="dot" aria-hidden="true"></span>events ingested <b>${v.evText}</b><span class="up" aria-hidden="true">▲</span></div>
` : null}
</div>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 28px; font-size: 14px">
${(v.navLinks || []).map((nl, i6) => html`
<a href=${nl.href}>${nl.label}</a>
`)}
<div style="display: flex; gap: 8px">
<button class="keybtn" onClick=${v.openKeys} aria-label="Keyboard shortcuts">?</button>
<button class="team" onClick=${v.toggleTheme} aria-label="Switch between blue team and red team"><span class="sw" aria-hidden="true"></span>${v.teamLabel}</button>
</div>
</div>
</nav>

<section class="lift" id="top" style="min-height: 760px; box-sizing: border-box; max-width: 1200px; margin: 0 auto; padding: 96px 40px 64px; display: flex; flex-direction: column; justify-content: center; gap: 28px">
${(v.grainOn) ? html`<div class="hero-glow" aria-hidden="true"></div>` : null}
${(v.isBlue) ? html`<div class="shield" style="position: relative"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"></path><path d="M9 12l2 2 4-4"></path></svg>SHIELDS UP</div>` : null}
<div style="position: relative; font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--fg3)">${v.cover.tag}</div>
<h1 style="position: relative; margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(56px, 10vw, 128px); line-height: .98; letter-spacing: -.03em">Julius<br />Davis-Hochstein</h1>
<p style="position: relative; margin: 0; max-width: 620px; font-size: 19px; line-height: 1.55; color: var(--fg2)">${v.cover.line}</p>
<div style="display: flex; flex-wrap: wrap; gap: 12px">
<a class="cta primary" href=${v.cover.work}>See the work</a>
<a class="cta ghost" href="#contact" onClick=${v.runResume}>Resume (PDF)</a>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px 24px; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--line); font: 400 13px 'JetBrains Mono', monospace; color: var(--fg3)">
<div>Microsoft Sentinel / KQL</div>
<div>CrowdStrike Falcon</div>
<div>Tanium</div>
<div>Palo Alto / Zscaler</div>
<div>Cribl Stream</div>
</div>
</section>

${(v.hasInc) ? html`
<section class="lift" id="incident" style="border-top: 1px solid var(--line); padding: 96px 40px">
<div style="max-width: 1100px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="i0">${v.hd.i0}</div>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -.02em" data-scr="i0h">${v.hd.i0h}</h2>
<div class="panel" style="border-radius: 14px; padding: 22px 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px">
<div style="display: flex; flex-direction: column; gap: 8px; min-width: 0">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px"><span class=${v.inc.sevCls}>${v.inc.sevLab}</span><span style="font-weight: 500">INC-${v.inc.id} - red team session captured by lab telemetry</span></div>
<div style="font: 400 13px 'JetBrains Mono', monospace; color: var(--fg3)">${v.inc.count} events - ${v.inc.techCount} techniques - ${v.inc.hosts}</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<button class="cta ghost" onClick=${v.toggleLogs}>${v.inc.logsLabel}</button>
<button class="cta primary" onClick=${v.buildDet}>${v.inc.buildLabel}</button>
<button class="cta ghost" onClick=${v.clearSession}>Clear session</button>
</div>
</div>

${(v.incOpen) ? html`
<div class="panel inA" style="border-radius: 12px; overflow: hidden">
<div style="padding: 14px 18px; border-bottom: 1px solid var(--line); font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--fg3)">RAW EVENTS - process creation telemetry - click an alert ID to jump to its detection</div>
<div style="overflow-x: auto">
<div style="min-width: 860px">
<div class="logrow" style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .1em; text-transform: uppercase; color: var(--fg3)">
<div>alert</div><div>time</div><div>host</div><div>shell</div><div>command line</div><div>technique</div><div>sev</div>
</div>
${(v.inc.rows || []).map((ev, i7) => html`
<div class="logrow row" style="border-top: 1px solid var(--line)">
<div><button class="aid" onClick=${ev.go} aria-label="Show the detection for ${ev.aid}">${ev.aid} →</button></div>
<div style="font-family: 'JetBrains Mono', monospace; color: var(--fg3)">${ev.ts}</div>
<div style="font-family: 'JetBrains Mono', monospace">${ev.host}</div>
<div style="font-family: 'JetBrains Mono', monospace; color: var(--fg2)">${ev.sh}</div>
<div style="font-family: 'JetBrains Mono', monospace; overflow-wrap: anywhere">${ev.cmd}</div>
<div style="color: var(--fg2); overflow-wrap: anywhere">${ev.t} ${ev.tn}</div>
<div><span class=${ev.sevCls}>${ev.sevLab}</span></div>
</div>
`)}
</div>
</div>
</div>
` : null}

${(v.incBuilding) ? html`
<div class="panel" style="border-radius: 12px; padding: 20px 22px; font: 400 13px 'JetBrains Mono', monospace; --tacc: var(--a)">
<div style="color: var(--fg2)">${v.inc.stepText}</div>
<div class="tbar"><div style="width: ${v.inc.prog}"></div></div>
</div>
` : null}

${(v.incBuilt) ? html`
<div class="inA" style="display: flex; flex-direction: column; gap: 20px">
<div class="panel" style="border-radius: 12px; padding: 20px 22px; display: flex; flex-direction: column; gap: 12px">
<div style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--fg3)">ATTACK CHAIN</div>
<div class="chain">
${(v.inc.chain || []).map((cs, i8) => html`
${(cs.arrow) ? html`<span class="arr" aria-hidden="true">→</span>` : null}<span class="step">${cs.t}</span>
`)}
</div>
</div>
<div style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--fg3)">DETECTIONS BUILT (${v.inc.detCount})</div>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 480px), 1fr)); gap: 16px">
${(v.inc.dets || []).map((d, i9) => html`
<div class=${d.cls} id=${d.anchor}>
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px"><span class="idtag">${d.id} - INC-${v.inc.id}</span><span class="idtag">covers ${d.covers}</span></div>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px"><span class=${d.sevCls}>${d.sevLab}</span><span style="font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 18px">${d.name}</span></div>
<div style="font: 400 12px 'JetBrains Mono', monospace; color: var(--fg3)">${d.meta}</div>
<div style="font-size: 13px; color: var(--fg2)">source: ${d.src}</div>
<div style="display: flex; flex-direction: column; gap: 4px">
<div class="idtag">TRIGGERED BY</div>
${(d.trig || []).map((tr, i10) => html`
<div style="font: 400 12px 'JetBrains Mono', monospace; color: var(--fg2); overflow-wrap: anywhere"><span style="color: var(--acc)">${tr.aid}</span>  ${tr.host}  ${tr.cmd}</div>
`)}
</div>
<div class="idtag">DETECTION LOGIC (ANY SIEM / EDR)</div>
<div style="font-size: 14px; line-height: 1.5; color: var(--fg)">${d.logic}</div>
<div class="idtag">EXAMPLE QUERY - KQL (ports to SPL, Lucene or Sigma)</div>
<pre class="kql">${d.kql}</pre>
<div style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--fg3); margin-top: 4px">REMEDIATION</div>
<ol class="rem">
${(d.rem || []).map((rm, i11) => html`<li>${rm}</li>`)}
</ol>
</div>
`)}
</div>
<div class="panel" style="border-radius: 12px; padding: 22px 24px; display: flex; flex-direction: column; gap: 12px">
<div style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--fg3)">RESPONSE PLAN</div>
<ol class="rem">
${(v.inc.plan || []).map((pl, i12) => html`<li>${pl}</li>`)}
</ol>
</div>
</div>
` : null}
</div>
</section>
` : null}

${(v.isBlue) ? html`
<section class="lift" id="disciplines" style="border-top: 1px solid var(--line); padding: 96px 40px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 24px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="l1">${v.hd.l1}</div>
<div class=${v.zoneCls} style="display: flex; flex-direction: column; align-items: center; gap: 24px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--fg3)">${v.zone.tag}</div>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(48px, 9vw, 112px); line-height: 1; letter-spacing: -.03em; text-shadow: 0 0 40px rgba(var(--a-rgb),.18)">${v.zone.word}</h2>
<p style="margin: 0; max-width: 520px; font-size: 17px; line-height: 1.55; color: var(--fg2)">${v.zone.line}</p>
</div>
<div style="width: 100%; max-width: 560px; display: flex; flex-direction: column; gap: 4px; margin-top: 16px">
<input type="range" min="0" max="100" value=${v.pos} onInput=${v.slide} style="--p: ${v.posPct}" aria-label="Slide between engineering, detection and governance" />
<div style="display: flex; justify-content: space-between">
${(v.stops || []).map((s, i13) => html`
<button class=${s.cls} onClick=${s.go}>${s.label}</button>
`)}
</div>
</div>
<div class="panel ${v.zoneCls}" style="width: 100%; max-width: 560px; box-sizing: border-box; display: flex; flex-direction: column; margin-top: 16px; text-align: left; border-radius: 12px; padding: 18px 20px 6px">
<div style="font: 400 12px 'JetBrains Mono', monospace; color: var(--fg3); padding-bottom: 12px">${v.zone.cap}</div>
${(v.zone.items || []).map((it, i14) => html`
<div class="row" style="display: flex; gap: 20px; padding: 14px 0; border-top: 1px solid var(--line); font-size: 15px">
<div style="width: 96px; flex-shrink: 0; font: 400 13px 'JetBrains Mono', monospace; color: var(--fg3)">${it.k}</div>
<div style="min-width: 0; overflow-wrap: anywhere">${it.t}${(it.r) ? html`<button class="redact" title="Hover to declassify" aria-label="Redacted detail: ${it.r}">${it.r}</button>` : null}${(it.href) ? html` <a href=${it.href} style="white-space: nowrap; color: var(--acc)">view →</a>` : null}</div>
</div>
`)}
</div>
</section>

<section class="lift" id="console" style="border-top: 1px solid var(--line); padding: 96px 40px">
<div style="max-width: 820px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="l2">${v.hd.l2}</div>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -.02em" data-scr="h2">${v.hd.h2}</h2>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
${(v.chips || []).map((c, i15) => html`
<button class=${c.cls} onClick=${c.go}>${c.label}</button>
`)}
</div>
<div class="panel" style="border-radius: 12px; overflow: hidden">
<div style="display: flex; gap: 6px; padding: 12px 16px; border-bottom: 1px solid var(--line); background: var(--s2)" aria-hidden="true">
<div style="width: 10px; height: 10px; border-radius: 50%; background: var(--line2)"></div>
<div style="width: 10px; height: 10px; border-radius: 50%; background: var(--line2)"></div>
<div style="width: 10px; height: 10px; border-radius: 50%; background: var(--line2)"></div>
</div>
<div class=${v.qCls} style="display: flex; gap: 12px; padding: 18px 20px; border-bottom: 1px solid var(--line); font: 400 14px/1.6 'JetBrains Mono', monospace; background: var(--s0)">
<div style="color: var(--acc)" aria-hidden="true">></div>
<div style="min-width: 0; overflow-wrap: anywhere; white-space: pre-line">${v.q.text}<span class="caret" aria-hidden="true"></span></div>
</div>
<div class=${v.qCls} style="overflow-x: auto">
<div style="min-width: 520px">
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; padding: 12px 20px; font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .12em; text-transform: uppercase; color: var(--fg3)">
<div>${v.q.h1}</div>
<div>${v.q.h2}</div>
<div>${v.q.h3}</div>
</div>
${(v.q.rows || []).map((r, i16) => html`
<div class="row" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; padding: 14px 20px; border-top: 1px solid var(--line); font-size: 14px; line-height: 1.4">
<div style="overflow-wrap: anywhere">${r.a}</div>
<div style="overflow-wrap: anywhere; color: var(--fg2)">${r.b}</div>
<div style="overflow-wrap: anywhere; color: var(--fg2)">${r.c}</div>
</div>
`)}
</div>
</div>
${(v.q.note) ? html`<div style="padding: 12px 20px; border-top: 1px solid var(--line); font: 400 12px 'JetBrains Mono', monospace; color: var(--fg3)">${v.q.note}</div>` : null}
</div>
</div>
</section>

<section class="lift" id="coverage" style="border-top: 1px solid var(--line); padding: 96px 40px">
<div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 12px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="l3">${v.hd.l3}</div>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -.02em" data-scr="h3">${v.hd.h3}</h2>
<p style="margin: 0; max-width: 560px; font-size: 17px; line-height: 1.55; color: var(--fg2)">Pick a tactic. See what was built for it, how it gets detected, and the control it satisfies.</p>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start">
<div style="flex: 999 1 560px; min-width: 0; display: flex; flex-wrap: wrap; gap: 10px">
${(v.tiles || []).map((t, i17) => html`
<button class=${t.cls} onClick=${t.go}>${t.name}</button>
`)}
</div>
<div class="panel ${v.pickCls}" style="flex: 1 1 320px; min-width: 0; border-radius: 12px; padding: 24px; display: flex; flex-direction: column; gap: 20px">
<div style="font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 24px; color: var(--acc)">${v.sel.name}</div>
<div style="display: flex; flex-direction: column; gap: 6px">
<div style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--fg3)">ENGINEER</div>
<div style="font-size: 15px; line-height: 1.45">${v.sel.eng}</div>
</div>
<div style="display: flex; flex-direction: column; gap: 6px; border-top: 1px solid var(--line); padding-top: 16px">
<div style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--fg3)">DETECT</div>
<div style="font-size: 15px; line-height: 1.45">${v.sel.det}</div>
</div>
<div style="display: flex; flex-direction: column; gap: 6px; border-top: 1px solid var(--line); padding-top: 16px">
<div style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--fg3)">GOVERN</div>
<div style="font-size: 15px; line-height: 1.45">${v.sel.gov}</div>
</div>
</div>
</div>
</div>
</section>

` : null}
${(v.isRed) ? html`
<section class="lift" id="operations" style="border-top: 1px solid var(--line); padding: 96px 40px">
<div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 12px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="r1">${v.hd.r1}</div>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -.02em" data-scr="r1h">${v.hd.r1h}</h2>
<p style="margin: 0; max-width: 600px; font-size: 17px; line-height: 1.55; color: var(--fg2)">Offensive practice, kept to labs, coursework and my own deception layer for now. Every piece feeds a detection on the blue side.</p>
<div class="building"><span class="bdot" aria-hidden="true"></span>Red team experience: still building - cards marked BUILDING are next up</div>
</div>
<div class="opgrid">
${(v.redOps || []).map((o, i18) => html`
<div class=${o.cls}>
<div style="display: flex; justify-content: space-between; align-items: center; gap: 8px"><span style="font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .14em; color: var(--acc)">${o.k}</span><span class=${o.stCls}>${o.st}</span></div>
<div style="font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 22px">${o.title}</div>
<div style="font-size: 15px; line-height: 1.5; color: var(--fg2)">${o.body}</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px">
${(o.tags || []).map((tg, i19) => html`<span class="tag">${tg}</span>`)}
</div>
</div>
`)}
</div>
</div>
</section>

<section class="lift" id="engagements" style="border-top: 1px solid var(--line); padding: 96px 40px">
<div style="max-width: 980px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="r2">${v.hd.r2}</div>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -.02em" data-scr="r2h">${v.hd.r2h}</h2>
<div class="panel" style="border-radius: 12px; overflow: hidden">
<div style="overflow-x: auto">
<div style="min-width: 640px">
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; padding: 14px 20px; font: 500 11px 'JetBrains Mono', monospace; letter-spacing: .12em; text-transform: uppercase; color: var(--fg3)">
<div>status</div>
<div>objective</div>
<div>technique</div>
<div>blue side result</div>
</div>
${(v.redLog || []).map((lg, i20) => html`
<div class="row" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; padding: 14px 20px; border-top: 1px solid var(--line); font-size: 14px; line-height: 1.4">
<div style="font-family: 'JetBrains Mono', monospace; color: var(--fg3)">${lg.d}</div>
<div style="overflow-wrap: anywhere">${lg.o}</div>
<div style="font-family: 'JetBrains Mono', monospace; color: var(--fg2)">${lg.t}</div>
<div style="overflow-wrap: anywhere; color: var(--acc)">${lg.r}</div>
</div>
`)}
</div>
</div>
</div>
</div>
</section>

<section class="lift" id="training" style="border-top: 1px solid var(--line); padding: 96px 40px">
<div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="r3">${v.hd.r3}</div>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -.02em" data-scr="r3h">${v.hd.r3h}</h2>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
${(v.redTraining || []).map((c, i21) => html`<span class="cert panel">${c}</span>`)}
</div>
</div>
</section>
<section class="lift" id="sandbox" style="border-top: 1px solid var(--line); padding: 96px 40px">
<div style="max-width: 980px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="r4">${v.hd.r4}</div>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -.02em" data-scr="r4h">${v.hd.r4h}</h2>
<p style="margin: 0; max-width: 640px; font-size: 17px; line-height: 1.55; color: var(--fg2)">Type a bash, PowerShell or cmd command. The sandbox checks whether it is valid in that shell, explains what it does and maps it to MITRE ATT&CK. Nothing is executed - but the blue team is watching.</p>
<div class="sbx" role="region" aria-label="Command sandbox">
<div class="sbx-bar">
<div style="display: flex; gap: 6px; margin-right: 8px" aria-hidden="true"><i></i><i></i><i></i></div>
${(v.shellTabs || []).map((sh, i22) => html`
<button class=${sh.cls} onClick=${sh.go}>${sh.label}</button>
`)}
<div style="margin-left: auto; color: #8F8F8F; font-size: 12px">${v.logCount} events sent to blue team</div>
</div>
<div class="tout" aria-live="polite">
${(v.termLines || []).map((ln, i23) => html`
<div class=${ln.cls}>${ln.t}</div>
`)}
</div>
<div class="tin">
<label class="tprompt" for="cmdin">${v.prompt}</label>
<input id="cmdin" type="text" autocomplete="off" spellcheck="false" placeholder="type a command, or help" onKeyDown=${v.cmdKey} />
<button class="trun" onClick=${v.runBtn}>run ↵</button>
</div>
<div class="tsug">
<span style="color: #8F8F8F; font-size: 12px; margin-right: 4px">try</span>
${(v.sugg || []).map((sg, i24) => html`
<button class="tchip" onClick=${sg.go}>${sg.t}</button>
`)}
</div>
</div>
</div>
</section>
` : null}

<section class="lift" id="contact" style="border-top: 1px solid var(--line); padding: 96px 40px 48px">
<div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 32px">
<div style="font: 500 12px 'JetBrains Mono', monospace; letter-spacing: .16em; color: var(--acc)" data-scr="l4">${v.hd.l4}</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px">
<a class="cta primary" href="mailto:juliusdavis.hochstein@gmail.com">juliusdavis.hochstein@gmail.com</a>
<a class="cta ghost" href="https://www.linkedin.com/in/julius-davis-hochstein" target="_blank" rel="noopener noreferrer">LinkedIn</a>
<a class="cta ghost" href="https://github.com/JDH-Cyber" target="_blank" rel="noopener noreferrer">GitHub</a>
<a class="cta ghost" href="#contact" onClick=${v.runResume}>Resume (PDF)</a>
</div>
<footer style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-top: 48px; padding-top: 20px; border-top: 1px solid var(--line); font: 400 12px 'JetBrains Mono', monospace; color: var(--fg4)">
<div>[YOUR DOMAIN]</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px 18px">
<span>last deployed ${v.deployed}</span>
<span>build <span style="color: var(--acc)">${v.build}</span></span>
<span>0 open vulns</span>
<span>SPF / DKIM / DMARC enforced</span>
</div>
</footer>
</div>
</section>

</div>`;
};

render(html`<${Site} />`, document.getElementById('app'));
