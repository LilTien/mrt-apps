export default function stopsFile (file) {

    fetch(file) 
        .then(response => response.text())
        
}