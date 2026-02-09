	/*
	|--------------------------------------------------------------------------
	| system-monitor.js
	|--------------------------------------------------------------------------
	| Script dédié au monitoring système du serveur.
	| Ce fichier récupère les données CPU, RAM et Disk depuis l'API FastAPI
	| et met à jour les widgets du dashboard en temps réel.
	|
	| Emplacement : /assets/js/system-monitor.js
	| Chargé dans index.html via <script src="assets/js/system-monitor.js"></script>
	|--------------------------------------------------------------------------
	*/


	/* -------------------------------------------------------------------------
	   Fonction : fetchCPU()
	   -------------------------------------------------------------------------
	   - Appelle l'endpoint /api/system/cpu
	   - Récupère le pourcentage CPU renvoyé par FastAPI
	   - Met à jour l'élément HTML #cpu-value
	--------------------------------------------------------------------------- */
	async function fetchCPU() {
		try {
			const response = await fetch('/api/system/cpu'); // Appel API
			const data = await response.json();              // Conversion JSON
			document.getElementById('cpu-value').innerText = data.cpu_percent + '%';
		} catch (error) {
			console.error("Erreur CPU :", error);
		}
	}


	/* -------------------------------------------------------------------------
	   Fonction : fetchRAM()
	   -------------------------------------------------------------------------
	   - Appelle l'endpoint /api/system/ram
	   - Récupère le pourcentage RAM
	   - Met à jour l'élément HTML #ram-value
	--------------------------------------------------------------------------- */
	async function fetchRAM() {
		try {
			const response = await fetch('/api/system/ram');
			const data = await response.json();
			document.getElementById('ram-value').innerText = data.ram_percent + '%';
		} catch (error) {
			console.error("Erreur RAM :", error);
		}
	}


	/* -------------------------------------------------------------------------
	   Fonction : fetchDisk()
	   -------------------------------------------------------------------------
	   - Appelle l'endpoint /api/system/disk
	   - Récupère le pourcentage d'utilisation du disque
	   - Met à jour l'élément HTML #disk-value
	--------------------------------------------------------------------------- */
	async function fetchDisk() {
		try {
			const response = await fetch('/api/system/disk');
			const data = await response.json();
			document.getElementById('disk-value').innerText = data.disk_percent + '%';
		} catch (error) {
			console.error("Erreur Disk :", error);
		}
	}


	/* -------------------------------------------------------------------------
	   Rafraîchissement automatique
	   -------------------------------------------------------------------------
	   - Exécute les 3 fonctions toutes les 2 secondes (2000 ms)
	   - Permet un monitoring en quasi temps réel
	   - Fonctionne même si le frontend est protégé par Basic Auth
	--------------------------------------------------------------------------- */
	setInterval(() => {
		fetchCPU();
		fetchRAM();
		fetchDisk();
	}, 2000);