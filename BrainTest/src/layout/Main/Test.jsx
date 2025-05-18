const Test = () => {
    return (
      <section className="test">
        <div>
          <div className="carousel-wrapper" id="carouselWrapper">
            <button className="btn-arrow" onClick="moveSlide(-1)">
              &#10094
            </button>
            <div id="carouseItems" className="d-flex">
              <div id="carouse-item-custom">
                <img src="./assets/Images/2.png" />
              </div>
              <div id="carouse-item-custom">
                <img src="./assets/Images/3.png" />
              </div>
              <div id="carouse-item-custom">
                <img src="./assets/Images/4.png" />
              </div>
              <div id="carouse-item-custom">
                <img src="./assets/Images/5.png" />
              </div>
            </div>
            <button className="btn-arrow" onClick="moveSlide(1)">
              &#10095
            </button>
          </div>
        </div>
      </section>
    );
}

export default Test;