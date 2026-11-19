import "./css/PotionForm.css";
import { useState } from "react";
import { useSelector } from "react-redux";
import { ADD_POTION } from "../redux/Actions";
import { useDispatch } from "react-redux";
export default function PotionForm() {
  const [nom,setnom]=useState("")
  const [categorie,setcategorie]=useState("")
  const [Rarete,setRarete]=useState('')
  const [prix,setprix]=useState(0)
  const [champsplein,setchampsplein]=useState(false)
  const potions=useSelector((state)=>state.potions)
  const dispatch=useDispatch()
  function Enregistrer(e){
    e.preventDefault()
    if (nom==""||categorie==''||Rarete==''||prix<=0){
      setchampsplein(true)
    }
    else {
      setchampsplein(false)
      let obj={
        id:potions[potions.length-1].id+1,
        name:nom,
        category:categorie,
        rarity:Rarete,
        price:prix,
        favorite:false
      }
      dispatch({
        type:ADD_POTION,
        payload:obj
      })    
      setnom("")
      setcategorie("")
      setRarete("")
      setprix(0)
    }
  }
  return (
    <div className="potion-card">
      <h2 className="potion-title">
        <span className="potion-icon">🧪</span> Fabriquer une potion
      </h2>

      <form className="potion-form" onSubmit={Enregistrer}>
        <div className="field">
          <label htmlFor="nom">
            Nom <span className="required">*</span>
          </label>
          <input value={nom} onChange={(e)=>setnom(e.target.value)} id="nom" type="text" placeholder="Ex : Philtre de Brume" />
        </div>

        <div className="field">
          <label htmlFor="categorie">
            Catégorie <span className="required">*</span>
          </label>
          <select value={categorie} onChange={(e)=>setcategorie(e.target.value)} id="categorie">
            <option value="">--choisir--</option>
            <option value="soin">Soin</option>
            <option value="poison">Poison</option>
            <option value="buff">Amélioration</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="rarete">
            Rareté <span className="required">*</span>
          </label>
          <select value={Rarete} onChange={(e)=>setRarete(e.target.value)} id="rarete">
            <option value="">--choisir--</option>
            <option value="commune">Commune</option>
            <option value="rare">Rare</option>
            <option value="epique">Épique</option>
            <option value="legendaire">Légendaire</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="prix">
            Prix en pièces d'or <span className="required">*</span>
          </label>
          <input value={prix} onChange={(e)=>setprix(e.target.value)} id="prix" type="number" placeholder="Ex : 75" />
        </div>
        {champsplein && 'les champs ne son pas valider'}
        <button type="submit" className="potion-btn">
          ✦ Fabriquer la potion
        </button>
      
      </form>
    </div>
  );
}