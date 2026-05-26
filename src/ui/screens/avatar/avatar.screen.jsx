import "./avatar.style.css"
import { ContainerScreen } from "../../components";
import { useNavigate } from "react-router-dom";
import useGlobalUser from "../../../context/global-user.context";
import { AVATAR } from "../../../constants/avatar.constant";
import { useForm } from "../../../hook/form/use-form.hook";
import { useState } from "react";

export function AvatarScreen() {
    const navigate = useNavigate();
    const [user, setUser] = useGlobalUser()
    const {formData, setFormData, handleChange} = useForm({avatar: null});

    useState(()=>{
        setFormData({avatar: user.avatar})
    },[user])

    function handleSalvar() {
        setUser({...user, avatar: formData.avatar})
        navigate("/home")
    }
    
    return (
        <ContainerScreen>
            <div className="avatar-screen">
                <h1>Escolha seu avatar</h1>
                <select name="avatar" value={formData.avatar} onChange={handleChange}>
                    <option value={1}>{AVATAR[1].nome}</option>
                    <option value={2}>{AVATAR[2].nome}</option>
                </select>
                {formData.avatar ? <img className="avatar" src={AVATAR[formData.avatar].img} alt="Avatar da Helen." /> : null}
                <button onClick={handleSalvar}>Salvar</button>
                <button onClick={()=>navigate("/home")}>Voltar</button>
            </div>
        </ContainerScreen>
    )

}