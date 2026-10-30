const faqData = [
  {
    title: "Frequently Asked Questions",
    text1:
      "Enjoy everything good that the internet has to offer. Get instant secured access to all the content you love. Hide your real IP address and encrypt your web traffic with military-grade encryption to stay safe online.",
    text2:
      "Encrypt your web traffic with military-grade encryption to stay safe from those who track what you view online.",
  },
  {
    title: "Global Layouts",
    text1:
      "Access content around the world through secure global VPN locations while protecting your privacy.",
    text2:
      "Choose from multiple server locations and encrypt your web traffic to stay safe online.",
  },
  {
    title: "Access to world's fastest VPN",
    text1:
      "Enjoy a fast and reliable VPN connection while browsing, streaming and working online.",
    text2:
      "Keep your internet traffic private with a secure encrypted connection.",
  },
];

function showFaq(index) {
  document.querySelectorAll(".faq-item").forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });

  const faq = faqData[index];

  document.getElementById("faqContent").innerHTML = `
    <h4 class="poppins-500 mb-4">${faq.title}</h4>
    <p class="open-sans-400 lh-lg mb-4">${faq.text1}</p>
    <p class="open-sans-400 lh-lg mb-4">${faq.text2}</p>

    <div class="d-flex gap-3 flex-wrap mb-4">
        <span><img src="Images/flag1.png" alt="flag1" class="img-fluid"></span>
        <span><img src="Images/flag2.png" alt="flag2" class="img-fluid"></span>
        <span><img src="Images/flag3.png" alt="flag3" class="img-fluid"></span>
        <span><img src="Images/flag4.png" alt="flag4" class="img-fluid"></span>
        <span><img src="Images/flag5.png" alt="flag5" class="img-fluid"></span>
        <span><img src="Images/flag6.png" alt="flag6" class="img-fluid"></span>
    </div>

    <button class="bg-yellow text-white styled-btn2 styled-btn">
                Get Start Now <i class="fa-solid fa-arrow-right"></i>
              </button>
  `;
}




const tmData = [
  { name:'Bobby Lee',  role:'TechRadar@CEO', img:'images/tm-image1.png', quote:"Unlock VPN deliver some the best download speeds we've seen even from the most distant locations" },
  { name:'Bobby Lee',    role:'Founder, Nexa',  img:'images/tm-image2.png', quote:"Pro VPN proprietary Hydra protocol deliver some the best download speeds we've seen even from the most distant locations" },
  { name:'Maria Lopez', role:'Product Manager',img:'https://i.pravatar.cc/200?img=32', quote:'Clear communication at every step. I would happily recommend them to any growing business.' },
];
 
const tmQuote  = document.getElementById('tmQuote');
const tmAuthor = document.getElementById('tmAuthor');
const tmPhoto  = document.getElementById('tmPhoto');
const tmName   = document.getElementById('tmName');
const tmRole   = document.getElementById('tmRole');
const tmDots   = document.querySelectorAll('.tm__dot');
let tmIndex = 0;
 
tmDots.forEach((d, i) => { d.querySelector('img').src = tmData[i].img; });
 
function tmShow(i) {
  tmIndex = (i + tmData.length) % tmData.length;
  [tmQuote, tmAuthor].forEach(el => el.classList.add('is-hidden'));
  setTimeout(() => {
    const t = tmData[tmIndex];
    tmQuote.textContent = t.quote;
    tmPhoto.src = t.img; tmPhoto.alt = t.name;
    tmName.textContent = t.name;
    tmRole.textContent = t.role;
    [tmQuote, tmAuthor].forEach(el => el.classList.remove('is-hidden'));
  }, 250);
  tmDots.forEach((d, k) => d.classList.toggle('is-active', k === tmIndex));
}
 
document.getElementById('tmPrev').addEventListener('click', () => tmShow(tmIndex - 1));
document.getElementById('tmNext').addEventListener('click', () => tmShow(tmIndex + 1));
tmDots.forEach(d => d.addEventListener('click', () => tmShow(+d.dataset.i)));
tmShow(0);