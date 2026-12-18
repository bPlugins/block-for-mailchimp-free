
// The free themes and placements; anything else (saved by Pro) falls back to the first one.
export const FREE_THEMES = ['default', 'form1', 'form2', 'form3'];
export const FREE_PLACEMENTS = ['normal', 'modal'];
export const freeTheme = theme => FREE_THEMES.includes(theme) ? theme : 'default';
export const freePlacement = placement => FREE_PLACEMENTS.includes(placement) ? placement : 'normal';

// A value from block attributes is put into CSS only when it cannot close the rule or open a new one.
export const cssVal = (value, fallback = '') => {
    if ('number' === typeof value) return value;
    if ('string' === typeof value && !/[{}<>;\\@]/.test(value)) return value;
    return fallback;
};

export const getBoxValue = object => Object.values(object || {}).map(v => cssVal(v, '0')).join(' ');

// Random letters and digits for the OAuth state, from the browser's secure generator.
export const generateString = (length) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const bytes = new Uint32Array(length);
    window.crypto.getRandomValues(bytes);

    return Array.from(bytes, b => characters.charAt(b % characters.length)).join('');
}

export const tabController = () => {
    setTimeout(() => {
        const panelBodies = document.querySelectorAll('.components-panel__body-title button');
        panelBodies.forEach(item => {
            item.addEventListener('click', clickEveryItem);
        });

        function clickEveryItem() {
            this.removeEventListener('click', clickEveryItem);
            panelBodies.forEach(item => {
                if (item.getAttribute('aria-expanded') === 'true' && !item.isEqualNode(this)) {
                    item.click();
                }
            });
            setTimeout(() => {
                this.addEventListener('click', clickEveryItem);
            }, 500);
        }
    }, 500);
};

const defaultTheme = {
    titleColor: '#000',
    descColor: '#000',
    formBG: { color: '#efefef' },
    formPadding: { top: '20px', right: '20px', bottom: '20px', left: '20px' },
    icon: { color: "#fff" },
    fieldColors: { color: '#a3a3a3', bg: '#f5f7fa' },
    fieldPadding: { top: '2px', right: '13px', bottom: '2px', left: '13px' },
    fieldBorder: { radius: '5px' },
    fieldMargin: { top: '0px', right: '0px', bottom: '10px', left: '0px' },
    btnColors: { color: "#fff", bg: "#2355f2" },
    btnHovColors: { color: "#fff", bg: "#0575e67d" },
    btnPadding: { top: '8px', right: '20px', bottom: '8px', left: '20px' },
    btnBorder: { radius: '5px' },
    btnMargin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    titleMargin: { top: '0px', right: '0px', bottom: '15px', left: '0px' },
    descMargin: { top: '0px', right: '0px', bottom: '10px', left: '0px' }
}

export const checkTheme = (val) => {
    if (val === 'default') {
        return defaultTheme;
    }

    if (val === 'form1') {
        return {
            ...defaultTheme,
            titleColor: '#0575e6',
            descColor: '#fff',
            formBG: { color: '#2a2a2ae8' },
            formPadding: { top: '70px', right: '50px', bottom: '70px', left: '50px' },
            fieldColors: { bg: '#fff' },
            fieldBorder: { radius: '5px' },
            fieldMargin: { top: '0px', right: '0px', bottom: '0', left: '0px' },
            btnBorder: { radius: '5px' }
        }
    }

    if (val === 'form2') {
        return {
            ...defaultTheme,
            formPadding: { top: '50px', right: '50px', bottom: '70px', left: '50px' },
            icon: { color: "#000" },
            fieldPadding: { top: '0px', right: '0px', bottom: '0px', left: '10px' },
            fieldBorder: { radius: '5px' },
            btnPadding: { top: '8px', right: '20px', bottom: '8px', left: '20px' },
            fieldMargin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
            btnBorder: { radius: '5px' },

        }
    }

    if (val === 'form3') {
        return defaultTheme
    }
}

export const checkLayout = (layout, theme) => {
    if ('modal' === layout && FREE_THEMES.includes(theme)) {
        return {
            modal: { width: { desktop: '450px', tablet: '300px', mobile: '300px' } }
        }
    }
}
