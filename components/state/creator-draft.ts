"use client";
import { usePersistentState } from "./use-persistent-state";
export type CreatorDraft={step:number;name:string;email:string;handle:string;bio:string;expertise:string;symbol:string;company:string;thesis:string;catalysts:string;risks:string;targetPrice:string;disclosureAccepted:boolean;termsAccepted:boolean;submittedAt?:string};
export const emptyCreatorDraft:CreatorDraft={step:1,name:"",email:"",handle:"",bio:"",expertise:"",symbol:"",company:"",thesis:"",catalysts:"",risks:"",targetPrice:"",disclosureAccepted:false,termsAccepted:false};
export const useCreatorDraft=()=>usePersistentState<CreatorDraft>("proofstock.creator-draft.v1",emptyCreatorDraft);
