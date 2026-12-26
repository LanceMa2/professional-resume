// EDIT YOUR INFORMATION HERE
const me = {
  name: "Aslanie M. Alug",
  role: "Civil Engineer",
  photo: "Professional Civil Engineer Portrait_edited.png",
  contacts: [ // label, text shown, link, show copy button
    ["Call", "0906-527-1845", "tel:09065271845", true],
    ["Email", "aslanie_alug@yahoo.com", "mailto:aslanie_alug@yahoo.com", true],
    ["Facebook", "@aslaniealug02", "https://www.facebook.com/aslaniealug02", false],
    ["Location", "Iligan City, Lanao del Norte", "https://maps.google.com/?q=Iligan+City"]
  ],
  about: "A Civil Engineer and Construction Business Proprietor with professional experience in private construction, government infrastructure projects, and construction business management. Started my engineering career as a Project Engineer in 2011 and subsequently served as a Rural Infrastructure Engineer under ARMM Social Fund projects and Job Order Personnel at DPWH 1st District Engineering Office. Experienced in construction project implementation, planning and scheduling, quantity takeoff, cost estimation, quality control, and project documentation. Since 2017, I have been managing my own construction business, with involvement in project bidding, execution, completion, and turnover. Committed to delivering quality construction work, efficient project coordination, and continuous professional development.",
  highlight: "Committed to delivering quality construction work, efficient project coordination, and continuous professional development.",
  skills: ["Construction Project Management", "Quantity Take-off & Cost Estimation", "Construction Planning and Scheduling", "Technical Drawing Review", "Quality Control"],
  languages: [["Maranao","Native"],["Filipino","Fluent"],["English","Conversational"],["Bisaya","Conversational"]],
  software: [["Microsoft Excel","Good"],["Microsoft Word","Good"],["AutoCAD","Basic knowledge"],["PlanSwift","Basic knowledge"],["AI Tools","Practical knowledge"],["Google Workspace","Good"]],
  experience: [ // title, position, years, description
    ["Private Construction Company","Project Engineer","2011-2012","Started my professional career after passing the Civil Engineering Board Examination in 2011, gaining practical experience in construction project implementation and engineering operations."],
    ["DSWD-CDA Lanao Sur A Branch","Cluster Rural Infrastructure Engineer","2012-2013","Provided engineering assistance and technical support to community-implemented rural infrastructure projects under the ARMM Social Fund Program, from project initiation through construction completion and turnover."],
    ["DPWH, 1st District Engineering Office","Job Order Personnel","2014-2016","Served at the Department of Public Works and Highways (DPWH), 1st District Engineering Office, Matampay, Marawi City (now the Ministry of Public Works – BARMM, Lanao del Sur 1st District Engineering Office), gaining valuable experience in public infrastructure development, government engineering operations, project implementation, and construction project documentation."],
    ["Construction Business Proprietor","Construction Business Proprietor","2017-Present","Established and managed my own construction business, handling project bidding, construction implementation, coordination, and successful project completion and turnover."]
  ],
  education: [
  "St. Peter’s College",
  "Bachelor of Science in Civil Engineering (BSCE)",
  "Batch 2010",
  "Iligan City, Philippines"
]
};

const card = (title, body) => `<section class="card"><h2>${title}</h2>${body}</section>`;
const rows = list => list.map(([a,b]) => `<div class="row"><span>${a}</span><span>${b}</span></div>`).join('');

document.getElementById('app').innerHTML = `
<section class="card hero">
  <img src="${me.photo}" alt="${me.name}">
  <div><p class="role">${me.role}</p><h1>${me.name}</h1></div>
</section>` +
card('Contacts', `<div class="grid">${me.contacts.map(([label,text,link,copy]) =>
  `<div class="contact"><a href="${link}"><b>${label}</b><small>${text}</small></a>${copy ? `<button data-copy="${text}">Copy</button>` : ''}</div>`).join('')}</div>`) +
card('About', `<p>${me.about}</p><p class="note">${me.highlight}</p>`) +
card('Technical skills', `<ul>${me.skills.map(s => `<li>${s}</li>`).join('')}</ul>`) +
card('Languages', rows(me.languages)) +
card('Software proficiency', rows(me.software)) +
card('Experience', me.experience.map(([t,p,y,d], i) =>
  `<details ${i === 0 ? 'open' : ''}><summary>${t}<small>${p} (${y})</small></summary><p>${d}</p></details>`).join('')) +
card('Education', `
  <b>${me.education[0]}</b>
  <p>${me.education[1]}</p>
 <small>${me.education[2]} | ${me.education[3]}</small>
`)
;

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
  catch { b.textContent = 'Copy failed'; }
  setTimeout(() => b.textContent = 'Copy', 1500);
});
