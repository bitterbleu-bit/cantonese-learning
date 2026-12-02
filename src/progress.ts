import{useCallback,useRef,useState}from'react';
export type Field='learn'|'practice';
type Data={version:1;words:Record<string,{learn:number;practice:number}>;reviews:Record<string,number>};
const KEY='cantonese-learning.offline.v1';const empty=():Data=>({version:1,words:{},reviews:{}});
function load():Data{try{let raw=localStorage.getItem(KEY);if(!raw)return empty();let d=JSON.parse(raw);return d.version===1&&d.words&&d.reviews?d:empty()}catch{return empty()}}
export function useProgress(){const[data,setData]=useState<Data>(load),[error,setError]=useState(''),current=useRef(data);current.current=data;
const store=useCallback((next:Data)=>{current.current=next;setData(next);try{localStorage.setItem(KEY,JSON.stringify(next));setError('')}catch{setError('This browser cannot save progress. Progress will be lost when you close this session.')}},[]);
const count=useCallback((id:string,field:Field)=>data.words[id]?.[field]??0,[data]);
const bump=useCallback(async(id:string,field:Field)=>{let old=current.current,item={learn:0,practice:0,...old.words[id]};item[field]++;store({...old,words:{...old.words,[id]:item}})},[store]);
const reviewCount=useCallback((section:string,block:number)=>data.reviews[`${section}-t${block}`]??0,[data]);
const markReview=useCallback(async(section:string,block:number)=>{let old=current.current,key=`${section}-t${block}`;store({...old,reviews:{...old.reviews,[key]:(old.reviews[key]??0)+1}})},[store]);
return{count,bump,reviewCount,markReview,error,canWrite:true,role:'editor',connection:'connected'}}
export type Progress=ReturnType<typeof useProgress>;
