"use client";

import { useEffect } from "react";
import { readBrowserConsent, setBrowserConsent } from "@/lib/attribution";

const SCRIPT_ID = "whop-pixel-bootstrap";
const WHOP_PIXEL_SNIPPET = `!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");whop.setScope("biz_2UjVfsvtB2tIZT");whop.track("page");`;

function initialiseWhopPixel() {
  if (window.__zameettWhopPixelInitialized) return;

  const existingScript = document.getElementById(SCRIPT_ID);
  if (!existingScript) {
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.text = WHOP_PIXEL_SNIPPET;
    document.head.appendChild(script);
  }

  window.__zameettWhopPixelInitialized = typeof window.whop?.track === "function";
}

export default function WhopPixel() {
  useEffect(() => {
    const savedConsent = readBrowserConsent();
    setBrowserConsent(savedConsent);
    if (savedConsent.advertising) initialiseWhopPixel();

    function updateConsent(event) {
      const consent = setBrowserConsent(event.detail);
      if (consent.advertising) initialiseWhopPixel();
    }

    window.addEventListener("zameett:consent", updateConsent);
    return () => window.removeEventListener("zameett:consent", updateConsent);
  }, []);

  return null;
}
