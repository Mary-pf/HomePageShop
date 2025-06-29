'use client';

import { useEffect } from 'react';

export default function InitScripts() {
  useEffect(() => {
    // WOW init
    const wowScript = document.createElement('script');
    wowScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/wow/1.1.2/wow.min.js';
    wowScript.defer = true;
    wowScript.onload = () => {
      new WOW().init();
    };
    document.body.appendChild(wowScript);

    // GSAP
    const gsapScript = document.createElement('script');
    gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
    gsapScript.defer = true;
    document.body.appendChild(gsapScript);

    // Bootstrap Bundle
    const bootstrapScript = document.createElement('script');
    bootstrapScript.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js';
    bootstrapScript.defer = true;
    document.body.appendChild(bootstrapScript);
  }, []);

  return null;
}
