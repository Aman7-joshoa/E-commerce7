/**
 * Joshoa's Gym - Multilingual Enterprise Logic & Component Controller
 * Implements English, Amharic, Afaan Oromo, and Tigrinya Localization Systems
 */

// I18N Translation Dictionaries Matrix
const localizations = {
    en: {
        menu_overview: "Overview Matrix",
        menu_merch: "Merch & Inventory",
        menu_materials: "Gym Materials",
        menu_memberships: "Memberships",
        menu_config: "System Config",
        stat_revenue_label: "Total Gross Revenue",
        stat_members_label: "Active Memberships",
        stat_conversion_label: "Store Conversion Rate",
        panel_top_products: "Top Selling Store Inventory",
        panel_live_logs: "Live Action Register",
        badge_supps: "Supplements",
        badge_gear: "Gear",
        btn_add_product: "Add Product",
        eq_weights_title: "Foundational Dumbbells & Olympic Plates",
        eq_weights_desc: "Premium rubber hex variants, standard bars, and calibrated bumper stacks.",
        eq_machines_title: "Biomechanical Selectorized Stations",
        eq_machines_desc: "Pin-selected isolation plates, heavy-gauge steel cables, and industrial pulleys."
    },
    am: {
        menu_overview: "አጠቃላይ ሁኔታ",
        menu_merch: "እቃዎችና ክምችት",
        menu_materials: "የጂም ማቴሪያሎች",
        menu_memberships: "አባላት",
        menu_config: "የስርዓት ውቅረት",
        stat_revenue_label: "አጠቃላይ አጠቃላይ ገቢ",
        stat_members_label: "ንቁ አባላት",
        stat_conversion_label: "የሱቅ ሽያጭ ፍጥነት",
        panel_top_products: "በብዛት የተሸጡ እቃዎች",
        panel_live_logs: "የቀጥታ ክንውን መዝገብ",
        badge_supps: "ተጨማሪ ምግቦች",
        badge_gear: "መገልገያዎች",
        btn_add_product: "እቃ ጨምር",
        eq_weights_title: "መሰረታዊ ደምብሎች እና ኦሊምፒክ ሳህኖች",
        eq_weights_desc: "ከፍተኛ ጥራት ያላቸው የጎማ ሄክስ ደምብሎች፣ መደበኛ አሞሌዎች እና የተስተካከሉ የክብደት ሳህኖች።",
        eq_machines_title: "ባዮሜካኒካል የክብደት ማሽኖች",
        eq_machines_desc: "በፒን የሚመረጡ የክብደት ቁልል ሳህኖች፣ ጠንካራ የብረት ገመዶች እና የኢንዱስትሪ ፑሊዎች።"
    },
    om: {
        menu_overview: "Agarsiisa Walii-galaa",
        menu_merch: "Meesshaalee & Kuusaa",
        menu_materials: "Meeshaalee Jimmichaa",
        menu_memberships: "Miseensota",
        menu_config: "Sirreessaa Sirnaa",
        stat_revenue_label: "Galii Walii-galaa",
        stat_members_label: "Miseensota Socho'oo",
        stat_conversion_label: "Reetii Jijjiirama Shagaddaa",
        panel_top_products: "Meeshaalee Baay'ee Gurguraman",
        panel_live_logs: "Galmee Gocha Kallattii",
        badge_supps: "Dabalata Nyaataa",
        badge_gear: "Meeshaalee Deeggarsaa",
        btn_add_product: "Meeshaa Dabali",
        eq_weights_title: "Dambaloota Bu'uuraa & Sahanii Olompikii",
        eq_weights_desc: "Dambaloota kombaayinii rabaarii gosa hundaa, baroota idilee fi sahaniiwwan madaalawaa.",
        eq_machines_title: "Maashinoota Humna Biomechanic",
        eq_machines_desc: "Sahanoota filannoo piiniitiin hojjetan, funyoo sibiilaa jabaa fi paaliiwwan indaastirii."
    },
    ti: {
        menu_overview: "ሓፈሻዊ ትሕዝቶ",
        menu_merch: "ነገራትን ክምችትን",
        menu_materials: "ነገራት ጂም",
        menu_memberships: "ኣባላት",
        menu_config: "ውቅረት ስርዓት",
        stat_revenue_label: "ጠቕላላ እቶት",
        stat_members_label: "ንፉዓት ኣባላት",
        stat_conversion_label: "ናህሪ መሸጣ ድኳን",
        panel_top_products: "ብብዝሒ ዝተሸጡ ነገራት",
        panel_live_logs: "መዝገብ ቀጥታ ንጥፈታት",
        badge_supps: "ተወሳኺ ምግቢ",
        badge_gear: "መለማመዲ ነገራት",
        btn_add_product: "ንብረት ወስኽ",
        eq_weights_title: "መሰረታዊ ደምብላትን ኦሊምፒክ ፕሌትስን",
        eq_weights_desc: "ሉዑል ፅሬት ዘለዎም ሮቦት ሄክስ ደምብላት፣ ስታንዳርድ ባርታትን ዝተመጣጠኑ ናይ ክብደት ፕሌትስን።",
        eq_machines_title: "ባዮሜካኒካል ናይ ክብደት ማሽናት",
        eq_machines_desc: "ብፒን ዝምረጹ ናይ ክብደት ማሽናት፣ ድልዱላት ናይ ሓፂን ገመዳትን ናይ ኢንዱስትሪ ፑሊታትን።"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    initNavigationRouter();
    initLocalizationEngine();
    initUIComponents();
});

/**
 * Single Page Application Navigational Layout Switcher Router
 */
function initNavigationRouter() {
    const navItems = document.querySelectorAll(".nav-item");
    const viewPanes = document.querySelectorAll(".view-pane");
    const viewTitle = document.getElementById("view_title");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const target = item.getAttribute("data-target");

            // Update state modifiers on sidebar items
            navItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");

            // Toggle viewport visibility on main view canvases
            viewPanes.forEach(pane => {
                pane.id === `view_${target}` ? pane.classList.add("active") : pane.classList.remove("active");
            });

            // Transfer translation key reference to header title element
            const textSpan = item.querySelector("span");
            if (textSpan && textSpan.hasAttribute("data-i18n")) {
                viewTitle.setAttribute("data-i18n", textSpan.getAttribute("data-i18n"));
            } else {
                viewTitle.removeAttribute("data-i18n");
                viewTitle.textContent = textSpan ? textSpan.textContent : "Dashboard";
            }
            
            // Re-execute current localization sweep over newly active DOM tree
            executeLocalizationSweep(document.getElementById("language_selector").value);
        });
    });
}

/**
 * Localization Core Engine Handling Hot-Swapping Key References
 */
function initLocalizationEngine() {
    const selector = document.getElementById("language_selector");
    
    selector.addEventListener("change", (e) => {
        executeLocalizationSweep(e.target.value);
    });
    
    // Set system default baseline to English targets
    executeLocalizationSweep("en");
}

function executeLocalizationSweep(lang) {
    const dictionary = localizations[lang] || localizations["en"];
    const translatableElements = document.querySelectorAll("[data-i18n]");

    translatableElements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dictionary[key]) {
            el.textContent = dictionary[key];
        }
    });
}

/**
 * General Workspace UI Layout Modifiers
 */
function initUIComponents() {
    const toggleBtn = document.getElementById("sidebar_toggle");
    const sidebar = document.getElementById("sidebar");

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed");
        });
    }
}