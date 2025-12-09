// contract.js
// ===============================
// CONFIGURACIÓN DEL CONTRATO
// ===============================

// Dirección del contrato desplegado en Remix
const CONTRACT_ADDRESS = "0x0EBb943444f4E389BFE78Cb8FC1C054c16197b72";

// ABI del contrato CertificadosVFinal
const CONTRACT_ABI = [
    {
        "inputs":[{"internalType":"address","name":"_owner","type":"address"}],
        "stateMutability":"nonpayable",
        "type":"constructor"
    },
    {
        "anonymous":false,
        "inputs":[
            {"indexed":true,"internalType":"uint256","name":"id","type":"uint256"},
            {"indexed":false,"internalType":"string","name":"correo","type":"string"}
        ],
        "name":"SolicitudCreada",
        "type":"event"
    },
    {
        "anonymous":false,
        "inputs":[
            {"indexed":true,"internalType":"uint256","name":"id","type":"uint256"},
            {"indexed":false,"internalType":"string","name":"folio","type":"string"}
        ],
        "name":"SolicitudAprobada",
        "type":"event"
    },
    {
        "anonymous":false,
        "inputs":[
            {"indexed":true,"internalType":"uint256","name":"id","type":"uint256"},
            {"indexed":false,"internalType":"string","name":"motivo","type":"string"}
        ],
        "name":"SolicitudRechazada",
        "type":"event"
    },
    {
        "inputs":[{"internalType":"uint256","name":"id","type":"uint256"}],
        "name":"aprobarSolicitud",
        "outputs":[],
        "stateMutability":"nonpayable",
        "type":"function"
    },
    {
        "inputs":[{"internalType":"string","name":"folio","type":"string"}],
        "name":"consultarPorFolio",
        "outputs":[
            {"internalType":"string","name":"nombre","type":"string"},
            {"internalType":"string","name":"apellido1","type":"string"},
            {"internalType":"string","name":"apellido2","type":"string"},
            {"internalType":"string","name":"genero","type":"string"},
            {"internalType":"string","name":"institucion","type":"string"},
            {"internalType":"string","name":"profesion","type":"string"},
            {"internalType":"string","name":"entidad","type":"string"},
            {"internalType":"uint16","name":"anio","type":"uint16"}
        ],
        "stateMutability":"view",
        "type":"function"
    },
    {
        "inputs":[
            {"internalType":"string","name":"_nombre","type":"string"},
            {"internalType":"string","name":"_apellido1","type":"string"},
            {"internalType":"string","name":"_apellido2","type":"string"},
            {"internalType":"string","name":"_genero","type":"string"},
            {"internalType":"string","name":"_institucion","type":"string"},
            {"internalType":"string","name":"_profesion","type":"string"},
            {"internalType":"string","name":"_entidad","type":"string"},
            {"internalType":"uint16","name":"_anio","type":"uint16"},
            {"internalType":"string","name":"_correo","type":"string"}
        ],
        "name":"crearSolicitud",
        "outputs":[],
        "stateMutability":"nonpayable",
        "type":"function"
    },
    {
        "inputs":[],
        "name":"owner",
        "outputs":[{"internalType":"address","name":"","type":"address"}],
        "stateMutability":"view",
        "type":"function"
    },
    {
        "inputs":[
            {"internalType":"uint256","name":"id","type":"uint256"},
            {"internalType":"string","name":"motivo","type":"string"}
        ],
        "name":"rechazarSolicitud",
        "outputs":[],
        "stateMutability":"nonpayable",
        "type":"function"
    },
    {
        "inputs":[{"internalType":"uint256","name":"","type":"uint256"}],
        "name":"solicitudes",
        "outputs":[
            {"internalType":"string","name":"nombre","type":"string"},
            {"internalType":"string","name":"apellido1","type":"string"},
            {"internalType":"string","name":"apellido2","type":"string"},
            {"internalType":"string","name":"genero","type":"string"},
            {"internalType":"string","name":"institucion","type":"string"},
            {"internalType":"string","name":"profesion","type":"string"},
            {"internalType":"string","name":"entidad","type":"string"},
            {"internalType":"uint16","name":"anio","type":"uint16"},
            {"internalType":"string","name":"correo","type":"string"},
            {"internalType":"uint8","name":"estado","type":"uint8"},
            {"internalType":"string","name":"motivoRechazo","type":"string"},
            {"internalType":"string","name":"folioFinal","type":"string"}
        ],
        "stateMutability":"view",
        "type":"function"
    },
    {
        "inputs":[],
        "name":"totalSolicitudes",
        "outputs":[{"internalType":"uint256","name":"","type":"uint256"}],
        "stateMutability":"view",
        "type":"function"
    },
    {
        "inputs":[{"internalType":"uint256","name":"id","type":"uint256"}],
        "name":"verSolicitud",
        "outputs":[
            {"internalType":"string","name":"nombre","type":"string"},
            {"internalType":"string","name":"apellido1","type":"string"},
            {"internalType":"string","name":"apellido2","type":"string"},
            {"internalType":"string","name":"genero","type":"string"},
            {"internalType":"string","name":"institucion","type":"string"},
            {"internalType":"string","name":"profesion","type":"string"},
            {"internalType":"string","name":"entidad","type":"string"},
            {"internalType":"uint16","name":"anio","type":"uint16"},
            {"internalType":"string","name":"correo","type":"string"},
            {"internalType":"uint8","name":"estado","type":"uint8"},
            {"internalType":"string","name":"motivo","type":"string"},
            {"internalType":"string","name":"folioFinal","type":"string"}
        ],
        "stateMutability":"view",
        "type":"function"
    }
];

let web3;
let contract;

// ===============================
// FUNCIÓN PARA CARGAR EL CONTRATO
// ===============================
async function loadContract() {
    if (!window.ethereum) {
        alert("Instala MetaMask.");
        return;
    }

    web3 = new Web3(window.ethereum);

    // Aquí MetaMask pide permisos ✔️
    await window.ethereum.request({ method: "eth_requestAccounts" });

    // Crear instancia del contrato ✔️
    contract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);
}
