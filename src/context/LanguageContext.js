import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Products',
      services: 'Services',
      contact: 'Contact Us'
    },
    home: {
      heroTitle: 'Trusted Agricultural Machinery Manufacturer & Repair Services',
      heroSubtitle: 'Strong • Reliable • Farmer Trusted',
      callNow: 'Call Now',
      whatsappNow: 'WhatsApp Now',
      productHighlights: 'Our Products',
      viewAllProducts: 'View All Products',
      trustBadges: {
        gst: 'GST Registered',
        msme: 'MSME Certified',
        since: 'Since 2018'
      }
    },
    about: {
      title: 'About Us',
      intro: 'Jagruti Agriculture & Engineering Works is a trusted name in agricultural machinery manufacturing and repair services. Based in Dhanpura, Vadgam, Banaskantha, Gujarat, we have been serving farmers since 2018 with quality engineering solutions.',
      experience: 'With years of experience in manufacturing and repair, we operate from our factory/workshop to provide strong and affordable machinery for farmers across the region.',
      missionTitle: 'Our Mission',
      mission: 'To provide strong and affordable machinery for farmers',
      visionTitle: 'Our Vision',
      vision: 'Empowering agriculture with quality engineering'
    },
    products: {
      title: 'Our Products',
      subtitle: 'Quality Agricultural Machinery',
      cultivator: 'Cultivator',
      pavdo: 'Pavdo',
      rotavator: 'Rotavator',
      oVavni: 'O-Vavni',
      ripper: 'Ripper',
      gaman: 'Gaman',
      rePlough: 'Re-Plough',
      mbPlough: 'MB Plough'
    },
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive Agricultural Solutions',
      manufacturing: {
        title: 'Manufacturing Services',
        desc: 'We manufacture high-quality agricultural machinery including cultivators, rotavators, ploughs, and more. All our products are built with precision engineering and durable materials.'
      },
      repair: {
        title: 'Repair & Maintenance',
        desc: 'Expert repair and maintenance services for all types of agricultural machinery. We ensure your equipment runs smoothly and efficiently.'
      },
      fabrication: {
        title: 'Custom Fabrication',
        desc: 'Custom fabrication services tailored to your specific farming needs. We work closely with farmers to create solutions that fit their requirements.'
      },
      support: {
        title: 'Farmer Support & Guidance',
        desc: 'We provide ongoing support and guidance to farmers, helping them choose the right machinery and maintain it properly for optimal performance.'
      }
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Get in Touch',
      getInTouch: 'Get in Touch',
      address: 'Dhanpura, Vadgam, Banaskantha, Gujarat, India',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      form: {
        name: 'Name',
        phone: 'Phone Number',
        message: 'Message',
        send: 'Send Message'
      }
    },
    floating: {
      call: 'Call Us',
      whatsapp: 'WhatsApp Us'
    }
  },
  gu: {
    nav: {
      home: 'હોમ',
      about: 'અમારા વિશે',
      products: 'ઉત્પાદનો',
      services: 'સેવાઓ',
      contact: 'સંપર્ક કરો'
    },
    home: {
      heroTitle: 'વિશ્વસનીય કૃષિ યંત્રસામગ્રી ઉત્પાદક અને સમારકામ સેવાઓ',
      heroSubtitle: 'મજબૂત • વિશ્વસનીય • ખેડૂત વિશ્વાસ',
      callNow: 'હવે કૉલ કરો',
      whatsappNow: 'હવે WhatsApp કરો',
      productHighlights: 'અમારા ઉત્પાદનો',
      viewAllProducts: 'બધા ઉત્પાદનો જુઓ',
      trustBadges: {
        gst: 'GST નોંધાયેલ',
        msme: 'MSME પ્રમાણિત',
        since: '2018 થી'
      }
    },
    about: {
      title: 'અમારા વિશે',
      intro: 'જાગૃતિ એગ્રીકલ્ચર એન્ડ એન્જિનિયરિંગ વર્ક્સ કૃષિ યંત્રસામગ્રી ઉત્પાદન અને સમારકામ સેવાઓમાં વિશ્વસનીય નામ છે. ધનપુરા, વડગામ, બનાસકાંઠા, ગુજરાતમાં આધારિત, અમે 2018 થી ખેડૂતોને ગુણવત્તાપૂર્ણ એન્જિનિયરિંગ સોલ્યુશન્સ સાથે સેવા આપી રહ્યા છીએ.',
      experience: 'ઉત્પાદન અને સમારકામમાં વર્ષોના અનુભવ સાથે, અમે અમારા ફેક્ટરી/વર્કશોપમાંથી કામ કરીએ છીએ જેથી આ પ્રદેશના ખેડૂતોને મજબૂત અને સસ્તી મશીનરી પ્રદાન કરી શકાય.',
      missionTitle: 'અમારું મિશન',
      mission: 'ખેડૂતોને મજબૂત અને સસ્તી મશીનરી પ્રદાન કરવી',
      visionTitle: 'અમારી દ્રષ્ટિ',
      vision: 'ગુણવત્તાપૂર્ણ એન્જિનિયરિંગ સાથે કૃષિને સશક્ત બનાવવી'
    },
    products: {
      title: 'અમારા ઉત્પાદનો',
      subtitle: 'ગુણવત્તાપૂર્ણ કૃષિ યંત્રસામગ્રી',
      cultivator: 'કલ્ટિવેટર',
      pavdo: 'પાવડો',
      rotavator: 'રોટાવેટર',
      oVavni: 'ઓ-વાવણી',
      ripper: 'રિપર',
      gaman: 'ગામણ',
      rePlough: 'રી-પ્લાઉ',
      mbPlough: 'MB પ્લાઉ'
    },
    services: {
      title: 'અમારી સેવાઓ',
      subtitle: 'વ્યાપક કૃષિ સોલ્યુશન્સ',
      manufacturing: {
        title: 'ઉત્પાદન સેવાઓ',
        desc: 'અમે ઉચ્ચ ગુણવત્તાની કૃષિ યંત્રસામગ્રી ઉત્પાદન કરીએ છીએ જેમાં કલ્ટિવેટર, રોટાવેટર, પ્લાઉ અને વધુનો સમાવેશ થાય છે. અમારા તમામ ઉત્પાદનો સચોટ એન્જિનિયરિંગ અને ટકાઉ સામગ્રી સાથે બનાવવામાં આવે છે.'
      },
      repair: {
        title: 'સમારકામ અને જાળવણી',
        desc: 'બધા પ્રકારની કૃષિ યંત્રસામગ્રી માટે નિષ્ણાત સમારકામ અને જાળવણી સેવાઓ. અમે ખાતરી કરીએ છીએ કે તમારું સાધન સરળતાથી અને કાર્યક્ષમ રીતે ચાલે.'
      },
      fabrication: {
        title: 'કસ્ટમ ફેબ્રિકેશન',
        desc: 'તમારી ચોક્કસ ખેતીની જરૂરિયાતો માટે કસ્ટમ ફેબ્રિકેશન સેવાઓ. અમે ખેડૂતો સાથે નજીકથી કામ કરીએ છીએ જેથી તેમની જરૂરિયાતોને અનુરૂપ સોલ્યુશન્સ બનાવી શકાય.'
      },
      support: {
        title: 'ખેડૂત સહાય અને માર્ગદર્શન',
        desc: 'અમે ખેડૂતોને સતત સહાય અને માર્ગદર્શન પ્રદાન કરીએ છીએ, તેમને યોગ્ય મશીનરી પસંદ કરવામાં અને શ્રેષ્ઠ પ્રદર્શન માટે તેને યોગ્ય રીતે જાળવવામાં મદદ કરીએ છીએ.'
      }
    },
    contact: {
      title: 'સંપર્ક કરો',
      subtitle: 'સંપર્કમાં રહો',
      getInTouch: 'સંપર્કમાં રહો',
      address: 'ધનપુરા, વડગામ, બનાસકાંઠા, ગુજરાત, ભારત',
      phone: 'ફોન',
      whatsapp: 'WhatsApp',
      form: {
        name: 'નામ',
        phone: 'ફોન નંબર',
        message: 'સંદેશ',
        send: 'સંદેશ મોકલો'
      }
    },
    floating: {
      call: 'અમને કૉલ કરો',
      whatsapp: 'WhatsApp કરો'
    }
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      products: 'उत्पाद',
      services: 'सेवाएं',
      contact: 'संपर्क करें'
    },
    home: {
      heroTitle: 'विश्वसनीय कृषि मशीनरी निर्माता और मरम्मत सेवाएं',
      heroSubtitle: 'मजबूत • विश्वसनीय • किसान विश्वास',
      callNow: 'अभी कॉल करें',
      whatsappNow: 'अभी WhatsApp करें',
      productHighlights: 'हमारे उत्पाद',
      viewAllProducts: 'सभी उत्पाद देखें',
      trustBadges: {
        gst: 'GST पंजीकृत',
        msme: 'MSME प्रमाणित',
        since: '2018 से'
      }
    },
    about: {
      title: 'हमारे बारे में',
      intro: 'जागृति एग्रीकल्चर एंड इंजीनियरिंग वर्क्स कृषि मशीनरी निर्माण और मरम्मत सेवाओं में एक विश्वसनीय नाम है। धनपुरा, वडगाम, बनासकांठा, गुजरात में स्थित, हम 2018 से किसानों को गुणवत्तापूर्ण इंजीनियरिंग समाधान प्रदान कर रहे हैं।',
      experience: 'निर्माण और मरम्मत में वर्षों के अनुभव के साथ, हम अपने कारखाने/कार्यशाला से काम करते हैं ताकि क्षेत्र भर के किसानों को मजबूत और सस्ती मशीनरी प्रदान की जा सके।',
      missionTitle: 'हमारा मिशन',
      mission: 'किसानों के लिए मजबूत और सस्ती मशीनरी प्रदान करना',
      visionTitle: 'हमारी दृष्टि',
      vision: 'गुणवत्तापूर्ण इंजीनियरिंग के साथ कृषि को सशक्त बनाना'
    },
    products: {
      title: 'हमारे उत्पाद',
      subtitle: 'गुणवत्तापूर्ण कृषि मशीनरी',
      cultivator: 'कल्टीवेटर',
      pavdo: 'पावडो',
      rotavator: 'रोटावेटर',
      oVavni: 'ओ-वावनी',
      ripper: 'रिपर',
      gaman: 'गामण',
      rePlough: 'री-प्लाउ',
      mbPlough: 'MB प्लाउ'
    },
    services: {
      title: 'हमारी सेवाएं',
      subtitle: 'व्यापक कृषि समाधान',
      manufacturing: {
        title: 'निर्माण सेवाएं',
        desc: 'हम उच्च गुणवत्ता वाली कृषि मशीनरी का निर्माण करते हैं जिसमें कल्टीवेटर, रोटावेटर, हल और अधिक शामिल हैं। हमारे सभी उत्पाद सटीक इंजीनियरिंग और टिकाऊ सामग्री के साथ बनाए जाते हैं।'
      },
      repair: {
        title: 'मरम्मत और रखरखाव',
        desc: 'सभी प्रकार की कृषि मशीनरी के लिए विशेषज्ञ मरम्मत और रखरखाव सेवाएं। हम सुनिश्चित करते हैं कि आपका उपकरण सुचारू और कुशलता से चले।'
      },
      fabrication: {
        title: 'कस्टम फैब्रिकेशन',
        desc: 'आपकी विशिष्ट खेती की जरूरतों के अनुरूप कस्टम फैब्रिकेशन सेवाएं। हम किसानों के साथ मिलकर काम करते हैं ताकि उनकी आवश्यकताओं के अनुरूप समाधान बना सकें।'
      },
      support: {
        title: 'किसान सहायता और मार्गदर्शन',
        desc: 'हम किसानों को निरंतर सहायता और मार्गदर्शन प्रदान करते हैं, उन्हें सही मशीनरी चुनने और इष्टतम प्रदर्शन के लिए इसे ठीक से बनाए रखने में मदद करते हैं।'
      }
    },
    contact: {
      title: 'संपर्क करें',
      subtitle: 'संपर्क में रहें',
      getInTouch: 'संपर्क में रहें',
      address: 'धनपुरा, वडगाम, बनासकांठा, गुजरात, भारत',
      phone: 'फोन',
      whatsapp: 'WhatsApp',
      form: {
        name: 'नाम',
        phone: 'फोन नंबर',
        message: 'संदेश',
        send: 'संदेश भेजें'
      }
    },
    floating: {
      call: 'हमें कॉल करें',
      whatsapp: 'WhatsApp करें'
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

