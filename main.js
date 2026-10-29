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




const data = [
    { name:'Bobby Lee', role:'TechRadar@CEO', img:'https://i.pravatar.cc/200?img=47',
      text:"Unlock VPN deliver some of the best download speeds we've seen even from the most distant locations" },
    { name:'Sara Khan', role:'CyberDaily@Editor', img:'https://i.pravatar.cc/200?img=44',
      text:"Setup took two minutes and streaming never buffered once. It simply works wherever I travel" },
    { name:'Emma Clark', role:'SecureNet@CTO', img:'https://i.pravatar.cc/200?img=32',
      text:"No logs, strong encryption and a clean app. This is the VPN we now recommend to our whole team" },
    { name:'Ayesha Noor', role:'Freelance@Designer', img:'https://i.pravatar.cc/200?img=45',
      text:"Fast, private and affordable. Public Wi-Fi no longer worries me when I work from cafes" }
  ];
 
  let current = 0, timer;
  const $ = id => document.getElementById(id);
  const swaps = document.querySelectorAll('.swap');
  const floats = document.querySelectorAll('.float-av');
  floats.forEach((b,i) => b.querySelector('img').src = data[i].img);
 
  function render() {
    const d = data[current];
    $('quote').textContent = d.text;
    $('pImg').src = d.img; $('pImg').alt = d.name;
    $('pName').textContent = d.name;
    $('pRole').textContent = d.role;
    floats.forEach((b,i) => b.classList.toggle('active', i === current));
  }
  function go(i) {
    current = (i + data.length) % data.length;
    swaps.forEach(s => s.classList.add('out'));
    setTimeout(() => { render(); swaps.forEach(s => s.classList.remove('out')); }, 250);
    restart();
  }
  function restart() { clearInterval(timer); timer = setInterval(() => go(current + 1), 5000); }
 
  $('prev').onclick = () => go(current - 1);
  $('next').onclick = () => go(current + 1);
  floats.forEach(b => b.onclick = () => go(+b.dataset.i));
  render(); restart();