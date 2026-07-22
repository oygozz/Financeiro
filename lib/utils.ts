import {clsx,type ClassValue} from "clsx";import {twMerge} from "tailwind-merge";
export const cn=(...v:ClassValue[])=>twMerge(clsx(v));
export const money=(cents:number)=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(cents/100);
