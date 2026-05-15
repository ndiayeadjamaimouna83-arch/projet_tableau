const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("tel");
const btn = document.getElementById("btn-add");
const tbody = document.getElementById("liste_contact");
const indice_modifier = document.getElementById("indice");
let tab_contact = [];


btn.onclick = function () {
    if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {
        alert("tous les champs sont abligatoire")
    }
    else {
        let c = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: tel.value.trim()

        };
        if(indice_modifier.value==""){
            tab_contact.push(c);

        }else{
            tab_contact[indice_modifier.value]=c;
            btn.innerText="Ajouter";
            indice_modifier.value="";
            btn.classList.remove("btn-warning");
            btn.classList.add("btn-success");
        }
        
        remplir_table();
        prenom.value = "";
        nom.value = "";
        tel.value = "";
    }


}
function remplir_table() {
    tbody.innerHTML = "";
    tab_contact.forEach((contact, indice) => {
        tbody.innerHTML += `<tr>
                            <td>${indice + 1}</td>
                            <td>${contact.prenom}</td>
                            <td>${contact.nom}</td>
                            <td>${contact.tel}</td>
                            <td>
                                <button class="btn btn-sm btn-outline-warning" onclick ="modifier_contact('${indice}')">✏️</button>
                                <button class="btn btn-sm btn-outline-danger" onclick="suprimer_contact('${indice}')">❌</button>
                            </td>
                        </tr>`;

    });
}
function suprimer_contact(position){
    if(confirm("voulez vous suprimer ce contact ?")){
        tab_contact.splice(position,1);
        remplir_table();
    }


}
function modifier_contact(position){
    indice_modifier.value=position ;
    prenom.value =tab_contact[position].prenom;
    nom.value =tab_contact[position].nom;
    tel.value = tab_contact[position].tel;
    btn.innerText="mettre à jour";
    btn.classList.remove("btn-sucess");
    btn.classList.add("btn-warning");
}
function rechercher() {
    let valeur = document.getElementById("recherche").value.trim().toLowerCase();
    tbody.innerHTML = "";
    let compteur = 0;

    tab_contact.forEach((contact, indice) => {
        if (compteur < 5) {
            if (contact.prenom.toLowerCase().startsWith(valeur) || 
                contact.nom.toLowerCase().startsWith(valeur)) {
                
                tbody.innerHTML += `<tr>
                    <td>${indice + 1}</td> 
                    <td>${contact.prenom}</td>
                    <td>${contact.nom}</td>
                    <td>${contact.tel}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact('${indice}')">✏️</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="supprimer_contact('${indice}')">❌</button>
                    </td>
                </tr>`;
                compteur++;
            }
        }
    });

    if (compteur == 0 && valeur != "") {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-danger">Aucun contact trouvé</td></tr>`;
    }
}
let pageCourante = 1;
const PAR_PAGE = 5;
function remplir_table() {
  tbody.innerHTML = "";
  const totalPages = Math.max(1, Math.ceil(tab_contact.length / PAR_PAGE));
  if (pageCourante > totalPages) pageCourante = totalPages;

  const debut = (pageCourante - 1) * PAR_PAGE;
  const page  = tab_contact.slice(debut, debut + PAR_PAGE);

  page.forEach((contact, i) => {
    const indice = debut + i;
    tbody.innerHTML += `
      <tr>
        <td>${indice + 1}</td>
        <td>${contact.prenom}</td>
        <td>${contact.nom}</td>
        <td>${contact.tel}</td>
        <td>
          <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact('${indice}')">🖍️</button>
          <button class="btn btn-sm btn-outline-danger" onclick="Supprimer_contact('${indice}')">❌</button>
        </td>
      </tr>`;
  });

  document.getElementById("pageInfo").textContent = `Page ${pageCourante} / ${totalPages}`;
  document.getElementById("btnPrec").disabled = pageCourante === 1;
  document.getElementById("btnSuiv").disabled = pageCourante === totalPages;
}

function changerPage(dir) {
  const total = Math.ceil(tab_contact.length / PAR_PAGE);
  pageCourante = Math.min(Math.max(1, pageCourante + dir), total);
  remplir_table();
}
