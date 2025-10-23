export class PDFViewer {
    constructor(container) {
        this.container = container;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <h2>PDF Viewer</h2>
            <div id="pdf-viewer-container">
                <input type="file" id="pdf-file-input">
                <div id="pdf-render-area"></div>
            </div>
        `;

        document.getElementById('pdf-file-input').addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (file.type === 'application/pdf') {
                this.loadPdf(file);
            } else {
                alert('Please select a PDF file.');
            }
        });
    }

    loadPdf(file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const pdfData = new Uint8Array(event.target.result);
            this.renderPdf(pdfData);
        };
        reader.readAsArrayBuffer(file);
    }

    async renderPdf(pdfData) {
        const pdfjsLib = window['pdfjs-dist/build/pdf'];
        pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

        const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;
        const viewer = document.getElementById('pdf-render-area');
        viewer.innerHTML = ''; // Clear previous PDF

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const viewport = page.getViewport({ scale: 1.5 });
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            viewer.appendChild(canvas);

            await page.render({ canvasContext: context, viewport: viewport }).promise;
        }
    }
}
