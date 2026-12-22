import icons from 'url:../../img/icons.svg';
const numberResults = document.querySelector('.numberResults');
export default class View {
  data;
  render(data) {
    this.data = data;
    numberResults.style.display = 'none';
    const markup = this._generateMarkup();
    // It refers to the Object from [ ResultsView ] because (this)
    this.clear(); // To Clear The Spinner when Get Page
    this.parentElement.insertAdjacentHTML('afterbegin', markup);
  }
  renderNumResults(num) {
    numberResults.style.display = 'none';
    if (num > 0) {
      numberResults.style.display = 'block';
      numberResults.textContent = `${num} Results`;
    }
  }
  clear() {
    this.parentElement.innerHTML = '';
  }
  renderError(message = this.errorMessage) {
    const markup = `
              <div class="error">
                <div>
                  <svg>
                    <use href="${icons}#icon-alert-triangle"></use>
                  </svg>
                </div>
                <p>${message}</p>
              </div>
          `;
    this.clear();
    this.parentElement.insertAdjacentHTML('afterbegin', markup);
  }
  renderSpinner() {
    const markup = `
        <div class = "spinner"> 
          <svg>
          <use href="${icons}#icon-loader"></use>
          </svg>
      </div>
     `;
    this.clear();
    this.parentElement.insertAdjacentHTML('afterbegin', markup);
  }
}
