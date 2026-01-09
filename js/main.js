// COMPTES PAR DÉFAUT
// COMPTES ENTREPRISES PAR DÉFAUT
const companyAccounts = [
    {
        id: 'COMPANY_POLICE_LOCAL',
        name: 'Police Locale',
        username: 'policelocale',
        password: 'PoliceLocale2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Police Locale',
            description: 'Équipements et services pour la police locale',
            products: [
                { id: 'PL001', name: 'Uniforme Police', price: 150, stock: 50, category: 'Équipement' },
                { id: 'PL002', name: 'Menottes', price: 25, stock: 100, category: 'Accessoires' },
                { id: 'PL003', name: 'Radio', price: 80, stock: 30, category: 'Communication' },
                { id: 'PL004', name: 'Gilet pare-balles', price: 300, stock: 20, category: 'Protection' }
            ]
        }
    },
    {
        id: 'COMPANY_POLICE_FED',
        name: 'Police Fédérale',
        username: 'PoliceFédérale',
        password: 'Policefédérale2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Police Fédérale',
            description: 'Matériel professionnel pour la police fédérale',
            products: [
                { id: 'PF001', name: 'Badge Fédéral', price: 50, stock: 100, category: 'Identification' },
                { id: 'PF002', name: 'Équipement Tactique', price: 500, stock: 15, category: 'Équipement' },
                { id: 'PF003', name: 'Jumelles Vision Nocturne', price: 400, stock: 10, category: 'Surveillance' }
            ]
        }
    },
    {
        id: 'COMPANY_DEFENSE',
        name: 'Défense',
        username: 'Défense',
        password: 'Défense2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Défense',
            description: 'Équipements militaires et de défense',
            products: [
                { id: 'DEF001', name: 'Treillis Militaire', price: 200, stock: 40, category: 'Vêtements' },
                { id: 'DEF002', name: 'Casque Balistique', price: 350, stock: 25, category: 'Protection' },
                { id: 'DEF003', name: 'Sac à Dos Tactique', price: 120, stock: 50, category: 'Équipement' }
            ]
        }
    },
    {
        id: 'COMPANY_GOUVERNEMENT',
        name: 'Gouvernement',
        username: 'Gouvernement',
        password: 'Gouvernement2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Gouvernement',
            description: 'Fournitures administratives gouvernementales',
            products: [
                { id: 'GOV001', name: 'Documents Officiels', price: 10, stock: 500, category: 'Papeterie' },
                { id: 'GOV002', name: 'Tampon Officiel', price: 30, stock: 100, category: 'Accessoires' },
                { id: 'GOV003', name: 'Drapeau National', price: 45, stock: 50, category: 'Décoration' }
            ]
        }
    },
    {
        id: 'COMPANY_CHL',
        name: 'CHL',
        username: 'CHL',
        password: 'CHL2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'CHL',
            description: 'Matériel médical et hospitalier',
            products: [
                { id: 'CHL001', name: 'Blouse Médicale', price: 40, stock: 100, category: 'Vêtements' },
                { id: 'CHL002', name: 'Stéthoscope', price: 80, stock: 50, category: 'Instruments' },
                { id: 'CHL003', name: 'Kit Premiers Secours', price: 60, stock: 75, category: 'Urgence' }
            ]
        }
    },
    {
        id: 'COMPANY_BEEKERS',
        name: 'Beekers',
        username: 'Beekers',
        password: 'Beekers2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Beekers',
            description: 'Vêtements et accessoires mode',
            products: [
                { id: 'BEE001', name: 'T-Shirt Mode', price: 25, stock: 200, category: 'Vêtements' },
                { id: 'BEE002', name: 'Jean Designer', price: 80, stock: 100, category: 'Vêtements' },
                { id: 'BEE003', name: 'Casquette', price: 20, stock: 150, category: 'Accessoires' }
            ]
        }
    },
    {
        id: 'COMPANY_BRASSERIE',
        name: 'Brasserie',
        username: 'Brasserie',
        password: 'Brasserie2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Brasserie',
            description: 'Bières artisanales et boissons',
            products: [
                { id: 'BRA001', name: 'Bière Blonde', price: 5, stock: 500, category: 'Boissons' },
                { id: 'BRA002', name: 'Bière Brune', price: 6, stock: 400, category: 'Boissons' },
                { id: 'BRA003', name: 'Pack Dégustation', price: 25, stock: 100, category: 'Coffrets' }
            ]
        }
    },
    {
        id: 'COMPANY_CASINO',
        name: 'Casino',
        username: 'Casino',
        password: 'Casino2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Casino',
            description: 'Jetons et accessoires de casino',
            products: [
                { id: 'CAS001', name: 'Jetons VIP', price: 100, stock: 1000, category: 'Jetons' },
                { id: 'CAS002', name: 'Cartes de Poker', price: 15, stock: 200, category: 'Jeux' },
                { id: 'CAS003', name: 'Dés Luxe', price: 20, stock: 150, category: 'Accessoires' }
            ]
        }
    },
    {
        id: 'COMPANY_HARMONY',
        name: 'Harmony',
        username: 'Harmony',
        password: 'Harmony2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: 'https://discord.com/api/webhooks/1452685346734084198/CtzPDiJJYPRqruuJ3Ht4nlLyrcQ6W_9EPhBJRRyTj9PDK6B_4c8tKieXt7Dcs4W5kPYJ',
        shop: {
            name: 'Harmony',
            description: 'Station service et produits automobiles',
            products: [
                { id: 'HAR001', name: 'Bon Essence 50L', price: 80, stock: 300, category: 'Carburant' },
                { id: 'HAR002', name: 'Huile Moteur', price: 25, stock: 150, category: 'Entretien' },
                { id: 'HAR003', name: 'Kit Nettoyage Auto', price: 35, stock: 100, category: 'Accessoires' }
            ]
        }
    },
    {
        id: 'COMPANY_UPATOM',
        name: 'UpAtom',
        username: 'UpAtom',
        password: 'Upatom2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'UpAtom',
            description: 'Fast-food et restauration rapide',
            products: [
                { id: 'UPA001', name: 'Burger Menu', price: 12, stock: 200, category: 'Repas' },
                { id: 'UPA002', name: 'Frites Grande', price: 4, stock: 300, category: 'Accompagnement' },
                { id: 'UPA003', name: 'Boisson 50cl', price: 3, stock: 500, category: 'Boissons' }
            ]
        }
    },
    {
        id: 'COMPANY_TAXI',
        name: 'Taxi',
        username: 'Taxi',
        password: 'Taxi2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Taxi',
            description: 'Services et équipements taxi',
            products: [
                { id: 'TAX001', name: 'Bon Course 10km', price: 15, stock: 500, category: 'Services' },
                { id: 'TAX002', name: 'Abonnement Mensuel', price: 200, stock: 50, category: 'Abonnements' },
                { id: 'TAX003', name: 'Lumière Taxi', price: 80, stock: 30, category: 'Équipement' }
            ]
        }
    },
    {
        id: 'COMPANY_FERMIER',
        name: 'Fermier',
        username: 'Fermier',
        password: 'Fermier2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Fermier',
            description: 'Produits agricoles frais',
            products: [
                { id: 'FER001', name: 'Légumes Bio', price: 8, stock: 200, category: 'Légumes' },
                { id: 'FER002', name: 'Fruits Frais', price: 10, stock: 150, category: 'Fruits' },
                { id: 'FER003', name: 'Œufs Fermiers', price: 5, stock: 300, category: 'Produits' }
            ]
        }
    },
    {
        id: 'COMPANY_AIRLINE',
        name: 'Airline',
        username: 'Airline',
        password: 'Airline2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Airline',
            description: 'Compagnie aérienne et services',
            products: [
                { id: 'AIR001', name: 'Billet Économique', price: 150, stock: 100, category: 'Billets' },
                { id: 'AIR002', name: 'Billet Business', price: 400, stock: 50, category: 'Billets' },
                { id: 'AIR003', name: 'Bagage Supplémentaire', price: 30, stock: 200, category: 'Services' }
            ]
        }
    },
    {
        id: 'COMPANY_CARWASH',
        name: 'CarWash',
        username: 'CarWash',
        password: 'Carwash2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'CarWash',
            description: 'Lavage et entretien automobile',
            products: [
                { id: 'CAR001', name: 'Lavage Extérieur', price: 15, stock: 500, category: 'Services' },
                { id: 'CAR002', name: 'Lavage Complet', price: 30, stock: 300, category: 'Services' },
                { id: 'CAR003', name: 'Cirage Carrosserie', price: 50, stock: 100, category: 'Premium' }
            ]
        }
    },
    {
        id: 'COMPANY_TOWNBAR',
        name: 'TownBar',
        username: 'TownBar',
        password: 'Townbar2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'TownBar',
            description: 'Bar et boissons',
            products: [
                { id: 'BAR001', name: 'Cocktail Maison', price: 12, stock: 200, category: 'Boissons' },
                { id: 'BAR002', name: 'Bière Pression', price: 5, stock: 500, category: 'Bières' },
                { id: 'BAR003', name: 'Planche Apéro', price: 18, stock: 100, category: 'Nourriture' }
            ]
        }
    },
    {
        id: 'COMPANY_PIZZATHIS',
        name: 'PizzaThis',
        username: 'PizzaThis',
        password: 'Pizzathis2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'PizzaThis',
            description: 'Pizzeria et plats italiens',
            products: [
                { id: 'PIZ001', name: 'Pizza Margherita', price: 10, stock: 150, category: 'Pizzas' },
                { id: 'PIZ002', name: 'Pizza 4 Fromages', price: 14, stock: 120, category: 'Pizzas' },
                { id: 'PIZ003', name: 'Calzone', price: 12, stock: 100, category: 'Spécialités' }
            ]
        }
    },
    {
        id: 'COMPANY_LTD',
        name: 'LTD',
        username: 'LTD',
        password: 'LTD2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'LTD',
            description: 'Station essence et convenience store',
            products: [
                { id: 'LTD001', name: 'Recharge Essence', price: 75, stock: 400, category: 'Carburant' },
                { id: 'LTD002', name: 'Snacks', price: 3, stock: 600, category: 'Alimentation' },
                { id: 'LTD003', name: 'Boissons Fraîches', price: 2.5, stock: 800, category: 'Boissons' }
            ]
        }
    },
    {
        id: 'COMPANY_TROPICAL',
        name: 'Tropical',
        username: 'Tropical',
        password: 'Tropical2026@',
        role: 'company',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: '',
        shop: {
            name: 'Tropical',
            description: 'Bar tropical et cocktails exotiques',
            products: [
                { id: 'TRO001', name: 'Cocktail Tropical', price: 15, stock: 200, category: 'Cocktails' },
                { id: 'TRO002', name: 'Punch Exotique', price: 12, stock: 250, category: 'Boissons' },
                { id: 'TRO003', name: 'Tapas Tropicales', price: 10, stock: 150, category: 'Nourriture' }
            ]
        }
    }
];

// Fonction pour initialiser les comptes entreprises
function initCompanyAccounts() {
    let users = JSON.parse(localStorage.getItem('goPostalUsers')) || [];
    
    // Vérifier si les comptes entreprises existent déjà
    const existingCompanyIds = users.filter(u => u.role === 'company').map(u => u.id);
    
    // Ajouter les comptes qui n'existent pas encore
    companyAccounts.forEach(company => {
        if (!existingCompanyIds.includes(company.id)) {
            users.push(company);
        }
    });
    localStorage.setItem('goPostalUsers', JSON.stringify(users));
    return users;
}

// Initialiser automatiquement au chargement
if (typeof window !== 'undefined') {
    initCompanyAccounts();
}

const defaultUsers = [
    {
        id: 'DEFAULT_ADMIN',
        name: 'Administrateur',
        email: 'admin@gopostal.fr',
        password: 'admin123',
        role: 'admin',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: ''
    },
    {
        id: 'DEFAULT_USER1',
        name: 'Jean Dupont',
        email: 'jean.dupont@example.com',
        password: 'user123',
        role: 'user',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: ''
    },
    {
        id: 'DEFAULT_USER2',
        name: 'Marie Martin',
        email: 'marie.martin@example.com',
        password: 'user123',
        role: 'user',
        status: 'active',
        createdAt: '2025-01-01T00:00:00',
        lastLogin: null,
        webhookUrl: ''
    }
];

// Fonction utilitaire pour envoyer un webhook Discord pour les nouvelles commandes
async function sendWebhook(companyId, type, data) {
    // Uniquement pour les nouvelles commandes
    if (type !== 'order_created') return;
    
    console.log('Envoi webhook Discord pour nouvelle commande');
    
    const payload = {
        content: `<@&1444812430264762539> 🛒 **Nouvelle commande** - ${data.customerName}`,
        embeds: [{
            title: 'Détails de la commande',
            color: 0x4caf50,
            fields: [
                { name: 'Numéro de commande', value: data.orderNumber, inline: false },
                { name: 'Client', value: data.customerName, inline: true },
                { name: 'Total', value: `${data.total.toFixed(2)} €`, inline: true },
                {
                    name: 'Articles',
                    value: (data.items || []).map(item => `• ${item.name} × ${item.quantity} = ${(item.price * item.quantity).toFixed(2)} €`).join('\n'),
                    inline: false
                }
            ],
            timestamp: new Date().toISOString()
        }]
    };

    try {
        const response = await fetch('https://discord.com/api/webhooks/1447857105997664266/GY-ZB0T-obrDRyU3KYwiVp0mEwijQhJK3jB7Rzc3nlVLeAfSBGKC2eOuC6m6SG_e5zlF', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!response.ok) {
            console.error('Webhook Discord error:', response.status, await response.text());
        } else {
            console.log('Webhook Discord envoyé avec succès');
        }
    } catch (e) {
        console.error('Webhook Discord fetch error:', e);
    }
}

// Initialiser les utilisateurs dans localStorage si pas encore fait
function initUsers() {
    let users = JSON.parse(localStorage.getItem('goPostalUsers')) || [];

    // Toujours garantir la présence des comptes par défaut
    const existingIds = new Set(users.map(u => u && u.id).filter(Boolean));
    defaultUsers.forEach(u => {
        if (!existingIds.has(u.id)) {
            users.push(u);
        }
    });

    localStorage.setItem('goPostalUsers', JSON.stringify(users));
    return users;
}

const goPostalTranslations = {
    FR: {
        'header.search_placeholder': 'Rechercher...',
        'header.my_account': '👤 Mon Compte',
        'menu.send_package': 'Envoyer un colis',
        'menu.receive_package': 'Recevoir un colis',
        'menu.track_package': 'Suivre un colis',
        'menu.order': 'Commander',
        'menu.need_help': 'Besoin d\'aide ?',
        'menu.news': 'Actualité',
        'menu.traffic_info': 'Info Trafic',
        'menu.stock_info': 'Info Stock',
        'menu.company_status_info': 'Info Status Entreprise',
        'menu.become_client': 'Devenir Client',
        'menu.about': 'À propos de Go Postal',
        'menu.about_know_us': 'Mieux nous connaître',
        'menu.about_history': 'Histoire du groupe GLS',
        'menu.about_compliance': 'Conformité',
        'menu.about_responsibility': 'Responsabilité',
        'menu.about_certifications': 'Certifications',
        'menu.about_climat': 'Climat Protect',
        'menu.about_contact': 'Nous contacter',
        'login.welcome_title': 'Bienvenue',
        'login.welcome_text': "Veuillez entrer votre identifiant et votre mot de passe pour accéder au site.",
        'login.username': 'Identifiant',
        'login.password': 'Mot de passe',
        'login.submit': 'Se connecter',
        'login.error': 'Identifiant ou mot de passe incorrect',
        'home.hero_title': 'Bienvenue sur Go Postal',
        'home.hero_subtitle': "Votre partenaire de confiance pour tous vos besoins d'expédition et de livraison",
        'home.service_express_title': '📦 Livraison Express',
        'home.service_express_desc': 'Livraison en 24h partout en France métropolitaine avec suivi en temps réel',
        'home.service_international_title': '🌍 International',
        'home.service_international_desc': "Expédition vers plus de 200 pays dans le monde entier",
        'home.service_pro_title': '💼 Solutions Pro',
        'home.service_pro_desc': 'Services sur-mesure pour les entreprises et professionnels',
        'home.learn_more': 'En savoir plus',
        'home.become_client': 'Devenir client',
        'home.why_title': 'Pourquoi choisir Go Postal ?',
        'home.why_speed': 'Rapidité',
        'home.why_speed_desc': 'Livraison express en 24h',
        'home.why_security': 'Sécurité',
        'home.why_security_desc': 'Vos colis en toute sécurité',
        'home.why_tracking': 'Suivi',
        'home.why_tracking_desc': 'Traçabilité en temps réel',
        'home.why_eco': 'Écologique',
        'home.why_eco_desc': 'Engagement environnemental',
        'footer.tagline': 'Votre partenaire de confiance pour la livraison',
        'footer.quick_links': 'Liens rapides',
        'footer.send_package': 'Envoyer un colis',
        'footer.track_package': 'Suivre un colis',
        'footer.become_client': 'Devenir client',
        'footer.about': 'À propos',
        'footer.about_us': 'Qui sommes-nous',
        'footer.contact': 'Contact',
        'footer.legal': 'Mentions légales',
        'account.order_history': 'Historique de commande',
        'account.help': 'Aide',
        'send.title': '📦 Envoyer un Colis',
        'send.subtitle': 'Préparez votre envoi en quelques clics',
        'send.shipping_info': "Informations d'expédition"
    },
    NL: {
        'header.search_placeholder': 'Zoeken...',
        'header.my_account': '👤 Mijn account',
        'menu.send_package': 'Een pakket verzenden',
        'menu.receive_package': 'Een pakket ontvangen',
        'menu.track_package': 'Mijn pakket volgen',
        'menu.order': 'Bestellen',
        'menu.need_help': 'Hulp nodig?',
        'menu.news': 'Nieuws',
        'menu.traffic_info': 'Verkeersinfo',
        'menu.stock_info': 'Voorraadinfo',
        'menu.company_status_info': 'Bedrijfsstatus info',
        'menu.become_client': 'Klant worden',
        'menu.about': 'Over Go Postal',
        'menu.about_know_us': 'Leer ons beter kennen',
        'menu.about_history': 'Geschiedenis van de GLS-groep',
        'menu.about_compliance': 'Naleving',
        'menu.about_responsibility': 'Verantwoordelijkheid',
        'menu.about_certifications': 'Certificeringen',
        'menu.about_climat': 'Klimaat Protect',
        'menu.about_contact': 'Contact opnemen',
        'login.welcome_title': 'Welkom',
        'login.welcome_text': 'Voer uw gebruikersnaam en wachtwoord in om de site te openen.',
        'login.username': 'Gebruikersnaam',
        'login.password': 'Wachtwoord',
        'login.submit': 'Inloggen',
        'login.error': 'Onjuiste gebruikersnaam of wachtwoord',
        'home.hero_title': 'Welkom bij Go Postal',
        'home.hero_subtitle': 'Uw betrouwbare partner voor al uw verzend- en bezorgbehoeften',
        'home.service_express_title': '📦 Express levering',
        'home.service_express_desc': 'Levering binnen 24 uur in heel Frankrijk met realtime tracking',
        'home.service_international_title': '🌍 Internationaal',
        'home.service_international_desc': 'Verzending naar meer dan 200 landen wereldwijd',
        'home.service_pro_title': '💼 Zakelijke oplossingen',
        'home.service_pro_desc': 'Oplossingen op maat voor bedrijven en professionals',
        'home.learn_more': 'Meer informatie',
        'home.become_client': 'Klant worden',
        'home.why_title': 'Waarom Go Postal kiezen?',
        'home.why_speed': 'Snelheid',
        'home.why_speed_desc': 'Express levering binnen 24 uur',
        'home.why_security': 'Veiligheid',
        'home.why_security_desc': 'Uw pakketten veilig',
        'home.why_tracking': 'Tracking',
        'home.why_tracking_desc': 'Realtime traceerbaarheid',
        'home.why_eco': 'Milieuvriendelijk',
        'home.why_eco_desc': 'Milieu-engagement',
        'footer.tagline': 'Uw betrouwbare partner voor bezorging',
        'footer.quick_links': 'Snelle links',
        'footer.send_package': 'Een pakket verzenden',
        'footer.track_package': 'Een pakket volgen',
        'footer.become_client': 'Klant worden',
        'footer.about': 'Over',
        'footer.about_us': 'Wie zijn wij',
        'footer.contact': 'Contact',
        'footer.legal': 'Wettelijke vermeldingen',
        'account.order_history': 'Bestelgeschiedenis',
        'account.help': 'Hulp',
        'send.title': '📦 Een pakket verzenden',
        'send.subtitle': 'Bereid uw zending voor in enkele klikken',
        'send.shipping_info': 'Verzendinformatie'
    }
};

function goPostalGetLang() {
    const stored = localStorage.getItem('goPostalLang');
    return stored === 'NL' ? 'NL' : 'FR';
}

function goPostalSetLang(lang) {
    const normalized = lang === 'NL' ? 'NL' : 'FR';
    localStorage.setItem('goPostalLang', normalized);
    goPostalApplyTranslations();
    goPostalUpdateLangButton();
}

function goPostalT(key) {
    const lang = goPostalGetLang();
    return (goPostalTranslations[lang] && goPostalTranslations[lang][key]) || (goPostalTranslations.FR[key] || key);
}

function goPostalApplyTranslations() {
    const lang = goPostalGetLang();
    document.documentElement.lang = lang === 'NL' ? 'nl' : 'fr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (!key) return;
        el.textContent = goPostalT(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (!key) return;
        el.setAttribute('placeholder', goPostalT(key));
    });
}

function goPostalUpdateLangButton() {
    const langBtn = document.getElementById('langBtn');
    if (!langBtn) return;
    const lang = goPostalGetLang();
    langBtn.textContent = lang === 'FR' ? 'FR / NL' : 'NL / FR';
}

window.goPostalSetLang = goPostalSetLang;
window.goPostalGetLang = goPostalGetLang;
window.goPostalT = goPostalT;
window.goPostalApplyTranslations = goPostalApplyTranslations;
window.goPostalUpdateLangButton = goPostalUpdateLangButton;

// Gestion de la connexion
document.addEventListener('DOMContentLoaded', function() {
    const loginOverlay = document.getElementById('loginOverlay');
    const mainContent = document.getElementById('mainContent');
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    const langBtn = document.getElementById('langBtn');

    // Initialiser les utilisateurs
    initUsers();

    // Vérifier si l'utilisateur est déjà connecté
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    
    if (isLoggedIn === 'true') {
        // L'utilisateur est déjà connecté, masquer la fenêtre de connexion
        if (loginOverlay) {
            loginOverlay.classList.add('hidden');
        }
        if (mainContent) {
            mainContent.classList.remove('blurred');
        }
    }

    // Gestion de la soumission du formulaire de connexion
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Vérifier les identifiants
            if (authenticateUser(username, password)) {
                performLogin();
            } else {
                showError();
            }
        });
    }

    // Fonction d'authentification
    function authenticateUser(username, password) {
        const users = JSON.parse(localStorage.getItem('goPostalUsers')) || defaultUsers;
        const loginValue = (username || '').trim();
        const loginLower = loginValue.toLowerCase();
        
        // Chercher l'utilisateur
        const user = users.find(u => 
            (
                ((u.email || '').toLowerCase() === loginLower) ||
                ((u.name || '').toLowerCase() === loginLower) ||
                ((u.username || '').toLowerCase() === loginLower)
            ) && 
            u.password === password &&
            u.status === 'active'
        );
        
        if (user) {
            // Mettre à jour la dernière connexion
            user.lastLogin = new Date().toISOString();
            const userIndex = users.findIndex(u => u.id === user.id);
            users[userIndex] = user;
            localStorage.setItem('goPostalUsers', JSON.stringify(users));
            
            // Stocker les infos de l'utilisateur connecté
            sessionStorage.setItem('currentUser', JSON.stringify({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }));
            
            return true;
        }
        
        return false;
    }

    // Fonction pour effectuer la connexion
    function performLogin() {
        if (errorMessage) {
            errorMessage.classList.remove('show');
        }
        
        // Masquer l'overlay de connexion
        if (loginOverlay) {
            loginOverlay.classList.add('hidden');
        }
        
        // Retirer le flou du contenu (immédiat, sinon le site reste bloqué)
        if (mainContent) {
            mainContent.classList.remove('blurred');
        }

        // Fallback: forcer l'unblur après l'animation
        setTimeout(() => {
            if (mainContent && mainContent.classList.contains('blurred')) {
                mainContent.classList.remove('blurred');
            }
        }, 350);
        
        // Enregistrer la session
        sessionStorage.setItem('isLoggedIn', 'true');
    }

    // Fonction pour afficher le message d'erreur
    function showError() {
        if (errorMessage) {
            errorMessage.classList.add('show');
            
            setTimeout(() => {
                errorMessage.classList.remove('show');
            }, 3000);
        }
    }

    // Langue (i18n)
    goPostalUpdateLangButton();
    goPostalApplyTranslations();

    if (langBtn) {
        langBtn.addEventListener('click', function() {
            const next = goPostalGetLang() === 'FR' ? 'NL' : 'FR';
            goPostalSetLang(next);
        });
    }

    // Afficher le nom de l'utilisateur dans le header si connecté
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const accountBtn = document.querySelector('.account-btn');
    
    if (currentUser && accountBtn) {
        const label = '👤 ' + currentUser.name;
        const innerLabelEl = accountBtn.querySelector('span');
        if (innerLabelEl) {
            innerLabelEl.textContent = label;
        } else {
            accountBtn.textContent = label;
        }
        accountBtn.onclick = function() {
            showUserMenu();
        };
    }

    // Gestion des menus déroulants sur mobile
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const menuLink = item.querySelector('.menu-link');
        const submenu = item.querySelector('.submenu');
        
        if (submenu && menuLink && window.innerWidth <= 768) {
            menuLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Toggle submenu
                if (submenu.style.display === 'block') {
                    submenu.style.display = 'none';
                } else {
                    // Fermer tous les autres sous-menus
                    document.querySelectorAll('.submenu').forEach(sm => {
                        sm.style.display = 'none';
                    });
                    submenu.style.display = 'block';
                }
            });
        }
    });

    // Animation du scroll pour les liens internes
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Validation des formulaires
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        if (form.id !== 'loginForm') {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Vérifier si tous les champs requis sont remplis
                const requiredFields = form.querySelectorAll('[required]');
                let allValid = true;
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        allValid = false;
                        field.style.borderColor = '#e74c3c';
                    } else {
                        field.style.borderColor = '#e0e0e0';
                    }
                });
                
                if (allValid) {
                    // Formulaire valide
                    alert('Formulaire envoyé avec succès ! Nous vous recontacterons sous 48h.');
                    form.reset();
                } else {
                    alert('Veuillez remplir tous les champs obligatoires.');
                }
            });
        }
    });

    // Gestion de la barre de recherche
    const searchInput = document.querySelector('.search-bar input');
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const searchTerm = this.value.trim();
                if (searchTerm) {
                    alert('Recherche pour : ' + searchTerm);
                }
            }
        });
    }

    // Effet de survol pour les cartes de service
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Menu utilisateur
function showUserMenu() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    if (!currentUser) return;
    
    const menu = `
Mon Compte: ${currentUser.name}
Email: ${currentUser.email}
Rôle: ${currentUser.role === 'admin' ? 'Administrateur' : 'Utilisateur'}

Options:
- Se déconnecter
${currentUser.role === 'admin' ? '- Accéder au panneau admin' : ''}
    `;
    
    const choice = confirm(menu + '\n\nVoulez-vous vous déconnecter ?');
    
    if (choice) {
        logout();
    } else if (currentUser.role === 'admin') {
        const goToAdmin = confirm('Voulez-vous accéder au panneau admin ?');
        if (goToAdmin) {
            window.location.href = 'admin/login.html';
        }
    }
}

// Déconnexion
function logout() {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Rendre la fonction logout disponible globalement
window.logout = logout;

// Fonction utilitaire pour formater les dates
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('fr-FR', options);
}

// Fonction utilitaire pour valider les emails
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Fonction utilitaire pour valider les numéros de téléphone
function validatePhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone.replace(/\s/g, ''));
}