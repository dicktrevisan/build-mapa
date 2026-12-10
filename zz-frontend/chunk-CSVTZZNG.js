function o(n){return n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim()}function i(n,...t){let r=o(n);return r?t.some(e=>!!e&&o(e).includes(r)):!0}export{i as a};
