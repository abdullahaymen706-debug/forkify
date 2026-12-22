import View from './View.js';
class ResultsView extends View {
  parentElement = document.querySelector('.results');
  _generateMarkup() {
    console.log(this.data);
    return this.data.map(el => this._generateMarkupPreview(el)).join('');
  }
  _generateMarkupPreview(result) {
    return `
        <li class="preview">
                <a class="preview__link preview__link" href="#${result.id}">
                <figure class="preview__fig">
                    <img src="${result.image_url}" alt="Test" />
                </figure>
                <div class="preview__data">
                    <h4 class="preview__title">${result.title}</h4>
                    <p class="preview__publisher">${result.publisher}</p>
                </div>
                </a>
            </li>
    `;
  }
}
export default new ResultsView();
