
document.getElementById("servisForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let emri = document.getElementById("emri").value;
    let makina = document.getElementById("makina").value;
    let data = document.getElementById("data").value;
    let ora = document.getElementById("ora").value;
    let problemi = document.getElementById("problemi").value;

    if (emri == "" || makina == "" || data == "" ||
        ora == "" || problemi == "") {

        alert("Ju lutem plotesoni te gjitha fushat!");

    } else {

        alert("Takimi u rezervua me sukses!\n\n" +
              "Klienti: " + emri +
              "\nMakina: " + makina +
              "\nData: " + data +
              "\nOra: " + ora);

        document.getElementById("servisForm").reset();
    }

});
