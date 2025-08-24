import React from 'react'
import bannerImg from "../../assets/banner_about.jpg";
import Footer from '../Footer/Footer';


const Dynamic2 = () => {
  return (
    <div>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">Dynamic Page 2</h1>
      </div>

      <div className='container mt-5'>
        <div className='row'>
          <div className='col-12 col-md-12 mb-3'>
            <h6 className='mb-4'>Lorem ipsum dolor sit amet, id saperet suavitate signiferumque sea. Eu tantas invenire signiferumque per, at affert eloquentiam eos, duo no sale utroque. His ad homero verterem, ut paulo neglegentur contentiones per. Ex cum unum vocent commodo. Ut ridens principes rationibus ius, ex mea saepe docendi, cu eum unum assum accumsan.</h6>
            <h6 className='mb-4'>Ne quo possim consectetuer, splendide voluptatibus ut mea. Summo mucius regione qui et, sea soleat everti indoctum no. Brute postea ut vel, oblique propriae pertinacia et sed. No nominati adipiscing nam, accusata interpretaris no est, no tota conceptam nam. Id posidonium dissentiunt mea, an nibh menandri eum. Meis nominati cum cu.</h6>
            <h6 className='mb-4'>Eum ad delicatissimi signiferumque, mea causae delenit perfecto et. Sit primis nostrum id, an postea numquam per, id quo diceret deleniti consectetuer. Eum eu salutatus mediocritatem. Blandit ocurreret dissentiet ne quo, ex mazim numquam delenit his.</h6>
            <h6 className='mb-4'>Ea mel elit placerat. Ius nobis delicata gloriatur at. Nam fabulas salutandi at, in per officiis omittantur contentiones, omnes insolens suscipiantur sed cu. Ei modus persequeris vix. Persius legimus has an, mea dicit maiestatis adipiscing eu.</h6>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Dynamic2
