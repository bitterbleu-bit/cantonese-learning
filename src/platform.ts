import{useSyncExternalStore}from'react';import robot from'./robot-icon.svg?raw';
let query='(prefers-color-scheme: dark)';function subscribe(cb:()=>void){let m=matchMedia(query);m.addEventListener('change',cb);return()=>m.removeEventListener('change',cb)}
export function useApp(){let dark=useSyncExternalStore(subscribe,()=>matchMedia(query).matches,()=>false);return{theme:dark?'dark':'light',role:'editor',connection:'connected'}}
const decorative=new Set(['cast','practice','cheer','oops','bonus1','bonus2']);
export function useImage(ref:string|null|undefined){let src=ref&&decorative.has(ref)?'data:image/svg+xml,'+encodeURIComponent(robot):null;return{src,alt:'Colourful robot and 廣',status:src?'ready':'unavailable'}}
