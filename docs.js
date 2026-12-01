(() => {
  const pages = {
    'index.html': { title: 'Documentation' },
    'vision-loadingscreen.html': { title: 'Vision Loadingscreen' },
    'vision-resourcemanager.html': { title: 'Resource Manager' },
    'vision-rental.html': { title: 'Vision Rental' },
    'illenium-appearance.html': { title: 'Illenium Appearance' },
    'vision-queue.html': { title: 'Vision-Queue' },
  };
  const groups = [
    { title: 'START HERE', links: [{ href: 'index.html', label: 'Documentation home' }] },
    { title: 'VISION DEVELOPMENT', links: [
      { href: 'vision-loadingscreen.html', label: 'Vision Loadingscreen', sections: [['overview', 'Overview'], ['install', 'Installation'], ['config', 'Configuration'], ['logo', 'Logo'], ['troubleshoot', 'Troubleshooting']] },
      { href: 'vision-resourcemanager.html', label: 'Resource Manager', sections: [['overview', 'Overview'], ['install', 'Installation'], ['permissions', 'Permissions'], ['config', 'Configuration'], ['troubleshoot', 'Troubleshooting']] },
      { href: 'vision-rental.html', label: 'Vision Rental', sections: [['overview', 'Player flow'], ['install', 'Installation'], ['creator', 'Station creator'], ['config', 'Configuration'], ['troubleshoot', 'Troubleshooting']] },
      { href: 'illenium-appearance.html', label: 'Illenium Appearance', sections: [['overview', 'Overview'], ['install', 'Installation'], ['configure', 'Configuration'], ['shops', 'Shop locations'], ['troubleshoot', 'Troubleshooting']] },
      { href: 'vision-queue.html', label: 'Vision-Queue', sections: [['features', 'Features'], ['requirements', 'Requirements'], ['installation', 'Installation'], ['discord-setup', 'Discord bot setup'], ['images', 'Images'], ['commands', 'Commands'], ['permissions', 'Permissions'], ['exports', 'Exports'], ['priority', 'Priority calculation']] },
    ] },
  ];
  const pathname = location.pathname.split('/').pop() || 'index.html';
  const current = pages[pathname] ? pathname : 'index.html';
  document.body.classList.add('docs-shell');
  const sidebar = document.createElement('aside');
  sidebar.className = 'docs-sidebar';
  sidebar.setAttribute('aria-label', 'Documentation navigation');
  sidebar.innerHTML = `
    <a class="sidebar-brand" href="index.html"><img src="logonew.png" alt="" /><span>VISION <b>DEVELOPMENT</b><small>DOCUMENTATION</small></span></a>
    <label class="sidebar-search"><span>⌕</span><input id="docs-search" type="search" placeholder="Search docs..." aria-label="Search documentation" /><kbd>CTRL K</kbd></label>
    <nav class="sidebar-nav">${groups.map(group => `<section class="sidebar-group"><h2>${group.title}</h2>${group.links.map(item => `<div class="sidebar-entry"><a class="sidebar-link${current === item.href ? ' active' : ''}" data-nav-label="${item.label.toLowerCase()}" href="${item.href}"${current === item.href ? ' aria-current="page"' : ''}>${item.label}</a>${current === item.href && item.sections ? `<div class="sidebar-subnav">${item.sections.map(([id, label]) => `<a class="sidebar-sublink" href="${item.href}#${id}" data-nav-label="${label.toLowerCase()}">${label}</a>`).join('')}</div>` : ''}</div>`).join('')}</section>`).join('')}</nav>
    <div class="sidebar-bottom"><a class="sidebar-store" href="https://visiondevelopment.tebex.io/" target="_blank" rel="noreferrer"><span>Browse the Tebex store</span><b>↗</b></a><a class="sidebar-support" href="https://discord.gg/AEss42ttAA" target="_blank" rel="noreferrer">Discord product support ↗</a><span class="sidebar-caption">VISION DEVELOPMENT · FIVE M</span></div>`;
  document.body.prepend(sidebar);

  const header = document.querySelector('.topbar');
  if (header) {
    const storeButton = header.querySelector('.store-button');
    const storeHtml = storeButton ? storeButton.outerHTML : '<a class="store-button" href="https://visiondevelopment.tebex.io/" target="_blank" rel="noreferrer">Visit store <span>↗</span></a>';
    header.classList.add('docs-topbar');
    header.innerHTML = `<button class="sidebar-toggle" type="button" aria-label="Open documentation menu" aria-expanded="false"><span></span><span></span></button><div class="topbar-title"><span>Docs</span><b>/</b>${pages[current].title}</div><button class="language-toggle" type="button" aria-label="Change language"><span data-lang-en="EN">EN</span><i></i><span data-lang-hi="हिन्दी">हिन्दी</span></button>${storeHtml}`;
  }

  const backdrop = document.createElement('button');
  backdrop.className = 'sidebar-backdrop';
  backdrop.type = 'button';
  backdrop.setAttribute('aria-label', 'Close documentation menu');
  document.body.append(backdrop);
  const toggle = document.querySelector('.sidebar-toggle');
  const openMenu = () => {
    sidebar.classList.add('open');
    backdrop.classList.add('show');
    toggle?.setAttribute('aria-expanded', 'true');
  };
  const closeMenu = () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
    toggle?.setAttribute('aria-expanded', 'false');
  };
  toggle?.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    backdrop.classList.toggle('show', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  backdrop.addEventListener('click', closeMenu);
  sidebar.querySelectorAll('.sidebar-link').forEach(link => link.addEventListener('click', closeMenu));

  const search = document.querySelector('#docs-search');
  search?.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    sidebar.querySelectorAll('.sidebar-group').forEach(group => {
      const entries = [...group.querySelectorAll('.sidebar-entry')];
      let matches = 0;
      entries.forEach(entry => {
        const parent = entry.querySelector('.sidebar-link');
        const children = [...entry.querySelectorAll('.sidebar-sublink')];
        const parentMatch = parent.dataset.navLabel.includes(query);
        const childMatch = children.some(link => link.dataset.navLabel.includes(query));
        const visible = !query || parentMatch || childMatch;
        entry.hidden = !visible;
        parent.hidden = !parentMatch && !!query && !childMatch;
        children.forEach(link => { link.hidden = !!query && !link.dataset.navLabel.includes(query); });
        if (visible) matches++;
      });
      group.hidden = matches === 0;
    });
  });
  document.addEventListener('keydown', event => {
    if ((event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName))) {
      event.preventDefault();
      if (window.innerWidth <= 700) openMenu();
      search?.focus();
    }
    if (event.key === 'Escape') {
      if (search) { search.value = ''; search.dispatchEvent(new Event('input')); search.blur(); }
      closeMenu();
    }
  });

  const hindi = {
    'Documentation home':'दस्तावेज़ होम','START HERE':'शुरुआत','VISION DEVELOPMENT':'विज़न डेवलपमेंट','Documentation':'दस्तावेज़','Docs':'दस्तावेज़','Search docs...':'दस्तावेज़ खोजें...','Browse the Tebex store':'Tebex स्टोर देखें','Discord product support ↗':'Discord पर सहायता ↗','Visit store':'स्टोर देखें','Read documentation':'गाइड पढ़ें','Our resources':'हमारे संसाधन','Pick a product to open its dedicated setup guide.':'किसी प्रोडक्ट की सेटअप गाइड खोलें।','Everything you need':'आपको जो कुछ चाहिए','for your FiveM server.':'आपके FiveM सर्वर के लिए।','Installation steps, configuration guides, and troubleshooting for Vision Development resources.':'Vision Development संसाधनों के लिए इंस्टॉलेशन, कॉन्फ़िगरेशन और समस्या समाधान गाइड।','Browse documentation':'गाइड देखें','Visit Tebex store ↗':'Tebex स्टोर देखें ↗','FIVEM RESOURCE':'FIVEM संसाधन','ADMIN TOOL':'एडमिन टूल','VEHICLE SYSTEM':'वाहन सिस्टम','CHARACTER CUSTOMIZATION':'कैरेक्टर कस्टमाइज़ेशन','Install and customize video backgrounds, social links, theme, and logo.':'वीडियो बैकग्राउंड, सोशल लिंक, थीम और लोगो सेट करें।','Set permissions, manage resources, profile lag, and inspect map density.':'परमिशन सेट करें, रिसोर्स मैनेज करें और सर्वर परफॉर्मेंस देखें।','Set up rental stations, capsule kiosks, vehicle plans, and admin tools.':'रेंटल स्टेशन, कैप्सूल कियोस्क, वाहन और एडमिन टूल सेट करें।','Configure character setup, clothing, barber, tattoo, and outfit locations.':'कैरेक्टर, कपड़े, बार्बर, टैटू और आउटफिट लोकेशन सेट करें।','Need product support?':'प्रोडक्ट सहायता चाहिए?','Get help from Vision Development on Discord, or visit the Tebex store.':'Discord पर Vision Development से मदद लें या Tebex स्टोर देखें।','Join Discord':'Discord से जुड़ें','Tebex store':'Tebex स्टोर','Can\'t find what you need?':'ज़रूरी जानकारी नहीं मिली?','Support':'सहायता','Overview':'परिचय','Installation':'इंस्टॉलेशन','Configuration':'कॉन्फ़िगरेशन','Troubleshooting':'समस्या समाधान','Replace logo':'लोगो बदलें','Permissions':'परमिशन','Player flow':'प्लेयर प्रक्रिया','Station creator':'स्टेशन बनाएं','Shop locations':'शॉप लोकेशन','What it includes':'इसमें क्या शामिल है','Install the resource':'रिसोर्स इंस्टॉल करें','Edit ':'संपादित करें ','Replace the loading logo':'लोडिंग लोगो बदलें','Common checks':'आम समस्याओं की जांच','Admin tools in one dashboard':'एक डैशबोर्ड में एडमिन टूल','Choose a permission mode':'परमिशन मोड चुनें','Tune scans, alerts, and logs':'स्कैन, अलर्ट और लॉग सेट करें','Rent, pick up, return':'रेंट लें, पिकअप करें, लौटाएं','Install dependencies and resource':'डिपेंडेंसी और रिसोर्स इंस्टॉल करें','Build a station in-game':'गेम में स्टेशन बनाएं','Set rental rules in ':'रेंटल नियम सेट करें: ','Appearance and outfit tools':'अपियरेंस और आउटफिट टूल','Install dependencies in order':'डिपेंडेंसी सही क्रम में इंस्टॉल करें','Set prices and appearance options':'कीमत और अपियरेंस विकल्प सेट करें','Move or add shops and outfit rooms':'शॉप और आउटफिट रूम बदलें या जोड़ें','ON THIS PAGE':'इस पेज पर','All documentation':'सभी गाइड','Configure access →':'एक्सेस सेट करें →','Create a station →':'स्टेशन बनाएं →','Configure shops →':'शॉप सेट करें →','Configuration guide →':'कॉन्फ़िगरेशन गाइड →','What it controls':'यह क्या नियंत्रित करता है','Purpose':'काम','Mode':'मोड','Who can open the manager':'कौन मैनेजर खोल सकता है','The command does nothing or says access denied':'कमांड काम नहीं करता या एक्सेस अस्वीकृत है','The dashboard does not show live data':'डैशबोर्ड लाइव डेटा नहीं दिखाता','Discord audit logs are not arriving':'Discord ऑडिट लॉग नहीं आ रहे','Video background is blank':'वीडियो बैकग्राउंड खाली है','Resource does not start':'रिसोर्स शुरू नहीं होता','Tablet or rentals do not load':'टैबलेट या रेंटल लोड नहीं होते','Station creator access is denied':'स्टेशन क्रिएटर का एक्सेस अस्वीकृत है','Shop prompts do not appear':'शॉप प्रॉम्प्ट नहीं दिखते','Players cannot access the ped menu':'प्लेयर ped मेन्यू नहीं खोल पा रहे','Enable ':'चालू करें ','Set access':'एक्सेस सेट करें','Start it':'इसे शुरू करें','Open it':'इसे खोलें','Download':'डाउनलोड करें','Download and extract':'डाउनलोड और एक्सट्रैक्ट करें','Place it in resources':'इसे resources में रखें','Connect to test':'जुड़कर जांचें','Choose a rental':'रेंटल चुनें','Collect the car':'गाड़ी लें','Return it':'गाड़ी लौटाएं','Manage a lost car':'खोई गाड़ी मैनेज करें','Open the kiosk':'कियोस्क खोलें','Open the creator':'क्रिएटर खोलें','Place capsule and kiosk':'कैप्सूल और कियोस्क रखें','Set options and vehicles':'विकल्प और वाहन सेट करें','Edit later':'बाद में बदलाव करें','NEED A HAND?':'मदद चाहिए?'
  };
  Object.assign(hindi, {
    'One or more direct MP4 video backgrounds; the video audio is used automatically':'एक या अधिक सीधे MP4 वीडियो बैकग्राउंड; वीडियो की आवाज़ अपने-आप चलती है।','Editable welcome text, social link buttons, and accent color':'बदला जा सकने वाला स्वागत संदेश, सोशल लिंक बटन और एक्सेंट रंग।','Background blur/tint controls and a Discord button style':'बैकग्राउंड ब्लर/टिंट और Discord बटन की शैली।','Logo fill animation that follows the shape of your PNG':'PNG के आकार के अनुसार चलने वाला लोगो फिल एनीमेशन।','The pre-built UI files are in ':'पहले से तैयार UI फाइलें यहाँ हैं: ','A customizable FiveM intro with direct video backgrounds, social buttons, server text, an animated logo, and theme controls.':'सीधे वीडियो बैकग्राउंड, सोशल बटन, सर्वर टेक्स्ट, एनिमेटेड लोगो और थीम सेटिंग वाला FiveM इंट्रो।','Open the manager in-game with ':'गेम में मैनेजर खोलने के लिए यह कमांड चलाएं: ',' (the command can be changed in ':' (कमांड को यहाँ बदला जा सकता है: ','Authorized staff can start, stop, and restart resources, check live resource state, view server metrics, inspect performance data, and scan nearby MLO/map density.':'अनुमति प्राप्त स्टाफ रिसोर्स शुरू, बंद या रीस्टार्ट कर सकता है, लाइव स्थिति और सर्वर मेट्रिक्स देख सकता है, परफॉर्मेंस जांच सकता है और आसपास के MLO/मैप ऑब्जेक्ट स्कैन कर सकता है।','Client and server CPU tick-time and memory indicators':'क्लाइंट और सर्वर CPU टिक-टाइम तथा मेमोरी संकेतक।','Uptime, player count, tick rate, and resource counts':'अपटाइम, प्लेयर संख्या, टिक रेट और रिसोर्स की संख्या।','Nearby props, peds, vehicles, and map objects for density diagnostics':'डेंसिटी जांचने के लिए आसपास के प्रॉप्स, पेड, वाहन और मैप ऑब्जेक्ट।','Optional Discord audit logs for resource actions':'रिसोर्स गतिविधियों के लिए वैकल्पिक Discord ऑडिट लॉग।','A capsule-style rental station with an animated vehicle bay, in-world tablet, payments, timed rentals, deposits, and an in-game station creator.':'एनिमेटेड वाहन बे, गेम के अंदर टैबलेट, भुगतान, समय-सीमा वाले रेंटल, सिक्योरिटी डिपॉज़िट और स्टेशन क्रिएटर वाला कैप्सूल-स्टाइल रेंटल स्टेशन।','Walk to a station and press ':'स्टेशन तक जाएं और यह बटन दबाएं: ','Use the mouse on the in-world tablet.':'गेम के अंदर टैबलेट चलाने के लिए माउस का इस्तेमाल करें।','Select a vehicle and duration, choose Cash or Bank, then select Reserve & Pay.':'वाहन और अवधि चुनें, Cash या Bank चुनें, फिर Reserve & Pay दबाएं।','Walk to the capsule bay; it opens automatically as you approach. The rental timer starts at handover, not payment.':'कैप्सूल बे के पास जाएं; करीब पहुंचने पर यह अपने-आप खुलेगा। रेंटल का समय भुगतान पर नहीं, वाहन मिलने पर शुरू होता है।','Park on a capsule platform, exit the vehicle, and press ':'कैप्सूल प्लेटफॉर्म पर पार्क करें, वाहन से बाहर आएं और यह दबाएं: ','beside the bay. Meet the configured health threshold to receive the deposit refund.':' बे के पास। डिपॉज़िट वापस पाने के लिए वाहन की हेल्थ तय सीमा में होनी चाहिए।','Use Recover Vehicle on the tablet. Paid but uncollected reservations time out and are refunded.':'टैबलेट पर Recover Vehicle चुनें। भुगतान के बाद न लिया गया वाहन समय पूरा होने पर रद्द होकर रिफंड हो जाता है।','This copy identifies itself as Illenium Appearance ':'यह संस्करण Illenium Appearance ',' and includes the Vision UI. It supports framework adapters for QBCore, ESX, and ox_core, plus Qbox management integration.':' बताता है और इसमें Vision UI शामिल है। यह QBCore, ESX और ox_core फ्रेमवर्क अडैप्टर तथा Qbox मैनेजमेंट इंटीग्रेशन सपोर्ट करता है।','New character appearance setup':'नए कैरेक्टर का अपियरेंस सेटअप।','Clothing, barber, tattoo, and surgeon shops':'कपड़ों, बार्बर, टैटू और सर्जन की दुकानें।','Player outfits, job/gang clothing rooms, and management outfits':'प्लेयर आउटफिट, जॉब/गैंग कपड़ों के रूम और मैनेजमेंट आउटफिट।','Optional target and radial integrations':'वैकल्पिक target और radial इंटीग्रेशन।','Use one appearance/clothing system at a time. Disable conflicting shop or skin resources before enabling these locations.':'एक समय में एक ही अपियरेंस/कपड़ों का सिस्टम चलाएं। इन लोकेशन को चालू करने से पहले टकराने वाले शॉप या स्किन रिसोर्स बंद करें।','This resource creates ':'यह रिसोर्स अपने-आप ये टेबल बनाता है: ',' tables automatically.':'।','Requires ':'ज़रूरी है: ','OneSync, and QBCore, Qbox, ESX, or standalone mode. Framework detection defaults to ':'OneSync और QBCore, Qbox, ESX या standalone मोड। फ्रेमवर्क पहचान की डिफ़ॉल्ट सेटिंग है: ','Walk to a station and press ':'स्टेशन पर जाएं और दबाएं: ','The optional keybind is off by default: ':'वैकल्पिक कीबाइंड डिफ़ॉल्ट रूप से बंद है: ','Add one or more chat commands under ':'यहाँ एक या अधिक चैट कमांड जोड़ें: ','Use complete public URLs for media and links. Make sure the media host allows FiveM clients to fetch the video directly.':'मीडिया और लिंक के लिए पूरे सार्वजनिक URL इस्तेमाल करें। सुनिश्चित करें कि मीडिया होस्ट FiveM क्लाइंट को वीडियो सीधे डाउनलोड करने देता हो।','Configuration and the HTML interface are editable. The resource\'s client and server logic is escrow protected in the Tebex build.':'कॉन्फ़िगरेशन और HTML इंटरफेस बदले जा सकते हैं। Tebex बिल्ड में रिसोर्स का क्लाइंट और सर्वर लॉजिक escrow से सुरक्षित है।','Keep the full ':'पूरा ',' folder intact.':' फोल्डर जस का तस रखें।','The manifest loads ':'Manifest यह डिपेंडेंसी लोड करता है: ',' so both must be installed and started before the resource. Start the framework first as well.':' इसलिए रिसोर्स से पहले दोनों इंस्टॉल और शुरू होने चाहिए। फ्रेमवर्क भी पहले शुरू करें।','Use the framework that matches the server. Configure the database connection for oxmysql in ':'सर्वर के अनुसार सही फ्रेमवर्क चुनें। oxmysql का डेटाबेस कनेक्शन यहाँ सेट करें: ',' then restart and test character creation and each shop type.':' फिर रीस्टार्ट करके नया कैरेक्टर और हर शॉप प्रकार जांचें।','Set ':'सेट करें: ',' in ':' में ',' in-game':' गेम के अंदर',' as an authorized admin':' अधिकृत एडमिन के रूप में',' after your framework starts:':' फ्रेमवर्क शुरू होने के बाद:',' to your server\'s ':' अपने सर्वर के ',' directory.':' डायरेक्टरी में।',' Restart the server and join.':' सर्वर रीस्टार्ट करके जुड़ें।','The loading screen receives ':'लोडिंग स्क्रीन को ',' through the player connection deferral handler.':' प्लेयर कनेक्शन प्रक्रिया से मिलता है।','Check that OneSync is enabled, server artifacts meet the listed minimum, and the resource starts after the framework.':'जांचें कि OneSync चालू है, सर्वर आर्टिफैक्ट तय न्यूनतम संस्करण पर हैं और रिसोर्स फ्रेमवर्क के बाद शुरू होता है।','Confirm ':'पुष्टि करें: ',' and your group, ACE permission, or identifier is allowed.':' और आपका ग्रुप, ACE परमिशन या identifier अनुमति प्राप्त है।','Review ':'जांचें: ',' after confirming the included model files are present.':' और पुष्टि करें कि शामिल मॉडल फाइलें मौजूद हैं।'
  });
  Object.assign(hindi, {
    'Features':'विशेषताएं','Requirements':'ज़रूरी चीज़ें','Discord bot setup':'Discord bot सेटअप','Images':'इमेज','Commands':'कमांड','Exports':'एक्सपोर्ट','Priority calculation':'प्राथमिकता की गणना','How priority is calculated':'प्राथमिकता कैसे तय होती है','DISCORD PRIORITY QUEUE':'Discord प्राथमिकता कतार','LIVE CONNECTING CARD':'लाइव कनेक्टिंग कार्ड','DAILY LOGIN POINTS':'डेली लॉगिन पॉइंट्स'
  });
  const languageButton = header?.querySelector('.language-toggle');
  const originalTextNodes = new WeakMap();
  const applyLanguage = language => {
    const useHindi = language === 'hi';
    document.documentElement.lang = useHindi ? 'hi' : 'en';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement || node.parentElement.closest('code,pre,script,style,.brand-name,.language-toggle')) continue;
      if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
      const original = originalTextNodes.get(node);
      node.nodeValue = useHindi ? (hindi[original.trim()] ? original.replace(original.trim(), hindi[original.trim()]) : original) : original;
    }
    document.querySelectorAll('input[placeholder]').forEach(input => {
      if (!input.dataset.originalPlaceholder) input.dataset.originalPlaceholder = input.placeholder;
      input.placeholder = useHindi ? (hindi[input.dataset.originalPlaceholder] || input.dataset.originalPlaceholder) : input.dataset.originalPlaceholder;
    });
    languageButton?.classList.toggle('is-hindi', useHindi);
    languageButton?.setAttribute('aria-label', useHindi ? 'Switch to English' : 'हिंदी में बदलें');
  };
  const savedLanguage = localStorage.getItem('vision-docs-language') || 'en';
  applyLanguage(savedLanguage);
  languageButton?.addEventListener('click', () => {
    const next = document.documentElement.lang === 'hi' ? 'en' : 'hi';
    localStorage.setItem('vision-docs-language', next);
    applyLanguage(next);
  });
})();
