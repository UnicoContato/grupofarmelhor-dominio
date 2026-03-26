const stores = [
    {
        name: "FARMACIA NOSSA SENHORA DA SAUDE LTDA",
        cnpj: "45.615.299/0001-27",
        address: "R DR JOSE DOS SANTOS, 268A",
        districtCity: "CENTRO, LAMBARI - MG",
        cep: "37.480-000",
        phone: "(21) 2635-4903",
        phoneLink: "552126354903",
        email: "LEGAL@FARMACON.COM.BR",
        mapQuery: "R DR JOSE DOS SANTOS, 268A, LAMBARI MG"
    },
    {
        name: "DROGARIA SANTA CATARINA LTDA",
        cnpj: "63.134.309/0001-94",
        address: "R FABIANO PEREIRA KRAUSS, 52",
        districtCity: "CENTRO, LAMBARI - MG",
        cep: "37.480-000",
        phone: "(35) 3267-2020",
        phoneLink: "553532672020",
        email: "CONTATO@GESICONTABILIDADE.COM.BR",
        mapQuery: "R FABIANO PEREIRA KRAUSS, 52, LAMBARI MG"
    },
    {
        name: "FARMACIA LGJG LTDA",
        cnpj: "62.910.345/0001-30",
        address: "ROD JK-BR 459, SN, KM 107 LOJA 22 LOJA 23",
        districtCity: "IPIRANGA, POUSO ALEGRE - MG",
        cep: "37.556-140",
        phone: "(35) 3267-2020",
        phoneLink: "553532672020",
        email: "CONTATO@GESICONTABILIDADE.COM.BR",
        mapQuery: "ROD JK-BR 459, KM 107, POUSO ALEGRE MG"
    }
];

let lastScrollTop = 0;
const header = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop;
});

const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}
window.addEventListener('scroll', reveal);
reveal();

function setStore(index) {
    const store = stores[index];
    
    document.getElementById('store-name').textContent = store.name;
    document.getElementById('store-cnpj').textContent = `CNPJ: ${store.cnpj}`;
    document.getElementById('store-address').textContent = store.address;
    document.getElementById('store-district-city').textContent = store.districtCity;
    document.getElementById('store-cep').textContent = `CEP: ${store.cep}`;
    document.getElementById('store-phone').textContent = store.phone;
    document.getElementById('store-email').textContent = store.email;
    
    document.getElementById('nav-whatsapp').href = `https://wa.me/${store.phoneLink}`;
    
    document.getElementById('store-map').src = `https://maps.google.com/maps?q=${encodeURIComponent(store.mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

    // Atualiza o visual dos botões (borda e texto coloridos na seleção)
    document.querySelectorAll('.store-btn').forEach((btn, i) => {
        if (i === index) {
            btn.classList.remove('border-gray-200', 'text-gray-500', 'hover:border-primary-DEFAULT/50');
            btn.classList.add('border-primary-DEFAULT', 'text-primary-DEFAULT');
        } else {
            btn.classList.remove('border-primary-DEFAULT', 'text-primary-DEFAULT');
            btn.classList.add('border-gray-200', 'text-gray-500', 'hover:border-primary-DEFAULT/50');
        }
    });
}

document.getElementById('year').textContent = new Date().getFullYear();

const modal = document.getElementById('privacy-modal');
const openModalBtn = document.getElementById('open-modal');
const closeModalBtn = document.getElementById('close-modal');
const closeModalBtn2 = document.getElementById('close-modal-btn');
const modalOverlay = document.getElementById('modal-overlay');

openModalBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
});

function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

closeModalBtn.addEventListener('click', closeModal);
closeModalBtn2.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);