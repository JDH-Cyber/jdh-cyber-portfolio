{
const NIST = {
'GV.OV-03':'Cybersecurity risk management performance is evaluated and reviewed',
'ID.RA-01':'Vulnerabilities in assets are identified, validated and recorded',
'ID.RA-02':'Cyber threat intelligence is received from information sharing sources',
'ID.RA-06':'Risk responses are chosen, prioritized, planned, tracked and communicated',
'ID.RA-08':'Processes for receiving and responding to vulnerability disclosures are established',
'PR.DS-02':'Confidentiality, integrity and availability of data-in-transit are protected',
'PR.IR-01':'Networks and environments are protected from unauthorized logical access and usage',
'PR.PS-02':'Software is maintained, replaced and removed commensurate with risk',
'PR.PS-04':'Log records are generated and made available for continuous monitoring',
'DE.CM-03':'Personnel activity and technology usage are monitored',
'DE.CM-09':'Computing hardware, software, runtime environments and their data are monitored',
'DE.AE-02':'Potentially adverse events are analyzed',
'DE.AE-03':'Information is correlated from multiple sources',
'DE.AE-04':'Estimated impact and scope of adverse events are understood',
'DE.AE-06':'Information on adverse events is provided to authorized staff and tools',
'DE.AE-07':'Threat intelligence and other context are integrated into analysis',
'RS.MA-02':'Incident reports are triaged and validated',
'RS.MA-03':'Incidents are categorized and prioritized',
'RS.AN-03':'Analysis establishes what took place and the root cause',
'RS.CO-03':'Information is shared with designated stakeholders',
'RS.MI-01':'Incidents are contained'
};
const FN = {GV:'Govern',ID:'Identify',PR:'Protect',DE:'Detect',RS:'Respond',RC:'Recover'};
const CIS = {
'2.2':'Ensure authorized software is currently supported',
'7.1':'Establish and maintain a vulnerability management process',
'7.2':'Establish and maintain a remediation process',
'7.3':'Perform automated operating system patch management',
'7.5':'Perform automated vulnerability scans of internal assets',
'7.7':'Remediate detected vulnerabilities',
'8.2':'Collect audit logs',
'8.8':'Collect command-line audit logs',
'8.9':'Centralize audit logs',
'8.11':'Conduct audit log reviews',
'9.3':'Maintain and enforce network-based URL filters',
'9.6':'Block unnecessary file types',
'13.1':'Centralize security event alerting',
'17.8':'Conduct post-incident reviews'
};
const CTL = {'2':'Inventory and Control of Software Assets','7':'Continuous Vulnerability Management','8':'Audit Log Management','9':'Email and Web Browser Protections','13':'Network Monitoring and Defense','17':'Incident Response Management'};
const P = [
{n:'PowerShell script block logging pipeline',d:'Routed PowerShell Event ID 4104 through a log pipeline into the SIEM’s native Windows event table via an ingestion API, validated end to end with a synthetic event generator.',nist:['PR.PS-04','DE.CM-09','DE.AE-03'],cis:['8.2','8.8','8.9']},
{n:'Deception detection layer',d:'Active Directory honey user accounts and a honey computer, watched by EDR custom indicators of attack and SIEM analytics, with SOAR-driven containment.',nist:['DE.CM-03','DE.AE-02','DE.AE-06','RS.MI-01'],cis:['8.11','13.1']},
{n:'SOAR auto-close for low-severity PUP alerts',d:'Workflow that validates and closes low-severity potentially unwanted program detections with dynamic case comments - about 20 alerts a day, roughly 5 analyst-hours saved daily.',nist:['RS.MA-02','RS.MA-03'],cis:['13.1']},
{n:'Vulnerability management dashboards and scanning triage',d:'Severity trends, risk score over time and agency-segmented views built on endpoint and network scan data; used by 22 agency IT teams and risk managers.',nist:['ID.RA-01','ID.RA-06','GV.OV-03'],cis:['7.1','7.5','7.7']},
{n:'Out-of-band security advisories',d:'Formal advisories for critical and actively exploited vulnerabilities, written for executives and IT staff and distributed to 22 agencies.',nist:['ID.RA-02','ID.RA-08','ID.RA-06'],cis:['7.2','7.7']},
{n:'Composite RDP risk-scoring analytics',d:'SIEM analytics that combine several remote desktop logon signals into one risk score to rank sessions for review.',nist:['DE.CM-03','DE.AE-03','DE.AE-04'],cis:['8.11','13.1']},
{n:'SOC-managed firewall block list',d:'External dynamic list on the firewall manager so the SOC can block confirmed-malicious IPs from threat intelligence, with queries over the firewall syslog to verify.',nist:['DE.AE-07','RS.MI-01','PR.IR-01'],cis:[]},
{n:'Secure web gateway policy',d:'Cloud application and file type controls, per-user upload quotas and the TLS inspection they depend on.',nist:['PR.DS-02','PR.IR-01'],cis:['9.3','9.6']},
{n:'Windows 10 to 11 migration',d:'Moved more than 5,000 endpoints to a supported operating system, patched and configured at scale.',nist:['PR.PS-02'],cis:['2.2','7.3']},
{n:'Incident forensic write-up',d:'Investigation of a potentially unwanted program with about 159 days of dwell time: timeline, root cause, a formal report and a summary for management.',nist:['RS.AN-03','RS.CO-03'],cis:['17.8']}
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = s => 'p-' + s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const nIds = [...new Set(P.flatMap(p => p.nist))];
const cIds = [...new Set(P.flatMap(p => p.cis))];
const fns = Object.keys(FN).filter(f => nIds.some(i => i.startsWith(f)));
const ctls = [...new Set(cIds.map(i => i.split('.')[0]))];
document.getElementById('nums').innerHTML = [[P.length,'projects'],[nIds.length,'NIST CSF outcomes'],[fns.length,'of 6 CSF functions'],[cIds.length,'CIS safeguards'],[ctls.length,'CIS controls']].map(x => '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('');
const bars = (items, max) => items.map(x => '<div class="row"><span>'+esc(x[0])+'</span><div class="trk"><i data-w="'+(x[1]/max*100)+'"></i></div><span class="n">'+x[1]+'</span></div>').join('');
const nCount = Object.keys(FN).map(f => [FN[f], nIds.filter(i => i.startsWith(f)).length]);
document.getElementById('covN').innerHTML = bars(nCount, Math.max(...nCount.map(x => x[1])));
const cCount = ctls.sort((a,b) => a-b).map(c => ['CIS ' + c, cIds.filter(i => i.split('.')[0] === c).length]);
document.getElementById('covC').innerHTML = bars(cCount, Math.max(...cCount.map(x => x[1])));
const tag = (id, title, href) => '<a class="tag" href="'+href+'" title="'+esc(title)+'">'+esc(id)+'</a>';
document.getElementById('mx').innerHTML = P.map(p => '<tr id="'+slug(p.n)+'"><td data-l="Project"><b>'+esc(p.n)+'</b><p>'+esc(p.d)+'</p></td><td data-l="NIST CSF"><div class="tags">'+p.nist.map(i => tag(i, NIST[i], '#n-'+i)).join('')+'</div></td><td data-l="CIS v8"><div class="tags">'+(p.cis.length ? p.cis.map(i => tag(i, CIS[i], '#c-'+i)).join('') : '<span class="none">No direct safeguard</span>')+'</div></td></tr>').join('');
const used = (key, id) => P.filter(p => p[key].includes(id));
const card = (id, title, key, anchor) => '<div class="card" id="'+anchor+'"><h4><span class="id">'+esc(id)+'</span></h4><p>'+esc(title)+'</p><ul>'+used(key,id).map(p => '<li><a href="#'+slug(p.n)+'">'+esc(p.n)+'</a></li>').join('')+'</ul></div>';
document.getElementById('ixN').innerHTML = fns.map(f => '<div class="fn">'+FN[f]+' ('+f+')</div><div class="idx">'+Object.keys(NIST).filter(i => i.startsWith(f) && nIds.includes(i)).map(i => card(i, NIST[i], 'nist', 'n-'+i)).join('')+'</div>').join('');
document.getElementById('ixC').innerHTML = ctls.map(c => '<div class="fn">CIS '+c+' - '+CTL[c]+'</div><div class="idx">'+Object.keys(CIS).filter(i => i.split('.')[0] === c && cIds.includes(i)).map(i => card(i, CIS[i], 'cis', 'c-'+i)).join('')+'</div>').join('');
document.querySelectorAll('[data-w]').forEach(el => { el.style.width = el.dataset.w + '%'; });
}
