import { verbs } from '../data/verbs';
import type { Verb } from '../types/verb';
import { getRandomIndex } from "../utils/randomIndex";
import { isTextMatch } from "../utils/matchText";

const index:number = getRandomIndex(verbs);
const verb: Verb = verbs[index];
const spanishVerb = document.querySelector<HTMLElement>("#spanish-verb");
if(spanishVerb){
    spanishVerb.textContent = verb.spanish;
}


const form = document.querySelector<HTMLFormElement>(".verb-form");

const readField = (data: FormData, name: string): string => {
    const value = data.get(name);
    if(typeof value !== "string" ){
        throw new Error(`Missing or invalid field: ${name}`);

    }
    return value.trim();
}

const toArray = (value: string | string[]) :string[] => {
    return Array.isArray(value) ? value : [value];
}

form?.addEventListener("submit", (event)=> {
    event.preventDefault();
    const answers = new FormData(form);

    const base = readField(answers, "baseForm");
    const past = readField(answers, "pastTense");
    const pastP = readField(answers, "pastParticiple");

    const baseOk = isTextMatch(base, toArray(verb.baseForm))
    const pastOk = isTextMatch(past, toArray(verb.pastTense))
    const pastPOk = isTextMatch(pastP, toArray(verb.pastParticiple))

    if(baseOk && pastOk && pastPOk){
        console.log("Todo correcto");
    } else {
        console.log("Errors:")
        if(!baseOk){
            console.log(base);
        }
        if(!pastOk){
            console.log(past);
        }
        if(!pastPOk){
            console.log(pastP);
        }
    }
});
