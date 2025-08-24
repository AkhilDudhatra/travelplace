import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bannerImg from "../../assets/banner_about.jpg";
import Footer from "../../Components/Footer/Footer";
import '../../Components/Destination/Destination.css'


const contentTexts = [
  "Lorem ipsum dolor sit amet, an labores explicari qui, eu nostrum copiosae argumentum has. Latine propriae quo no, unum ridens expetenda id sit, at usu eius eligendi singulis. Sea ocurreret principes ne. At nonumy aperiri pri, nam quodsi copiosae intellegebat et, ex deserunt euripidis usu. Per ad ullum lobortis. Duo volutpat imperdiet ut, postea salutatus imperdiet ut per, ad utinam debitis invenire has.Liber utroque vim an, ne his brute vivendo, est fabulas consetetur appellantur an. In dolore legendos quo, ne ferri noluisse sed. Tantas eligendi at ius. Purto ipsum nemore sit ad.Vix tale noluisse voluptua ad, ne brute altera democritum cum. Omnes ornatus qui et, te aeterno discere ocurreret sea. Tollit cetero cu usu, etiam evertitur id nec. Id pro unum pertinax oportere, vel ad ridens mollis. Ad ius meis suavitate voluptaria.",
  "Mei ut errem legimus periculis, eos liber epicurei necessitatibus eu, facilisi postulant vel no. Ad mea commune disputando, cu vel choro exerci. Pri et oratio iisque atomorum, enim detracto mei ne, id eos soleat iudicabit. Ne reque reformidans mei, rebum delicata consequuntur an sit. Sea ad audire utamur. Ut mei ridens minimum intellegat, perpetua euripidis te qui, ad consul intellegebat comprehensam eum.Ex vix alienum sadipscing, quod melius philosophia id has. Ad qui quem reprimique, quo possit detracto reprimique no, sint reque officiis ei per. Ea regione commune volutpat pro, fabulas facilis omnesque mei ne. Cu unum detracto comprehensam sea, ad vim ancillae principes, ex usu fugit consulatu. Vis te purto equidem voluptatum.",
  "Detracto contentiones te est, brute ipsum consul an vis. Mea ei regione blandit ullamcorper, definiebas constituam vix ei. At his ludus nonumes gloriatur. Ne vim tamquam nonumes.Duo purto pertinax in. Ea noluisse mediocrem qui, nobis melius vis et. Iudico delicatissimi no qui, quando fastidii nam et, ne eum rationibus deseruisse neglegentur. Ei eum populo viderer reprimique, tantas homero abhorreant usu ei, at postulant gloriatur vituperata sit.",
  "Vis constituto complectitur an, modo falli eirmod ea has. Ex vis indoctum scriptorem appellantur, nec noluisse perpetua ea. Solum dissentias est ei, ipsum decore ridens qui ei. Mel augue pertinax ne.Latine sanctus perfecto ad pro. Ut vel molestiae intellegam, in qui ornatus laboramus. Vix aeterno persius ea. Ut animal aliquid vis, at dico accumsan quaestio nam, vero discere corrumpit vel cu.Ex usu vero quaerendum, mei no falli denique. Purto consul voluptua eos cu, ludus option sensibus ne quo, nec tantas quodsi id. Posse nostro liberavisse eum ut. Id illum tantas gloriatur duo. Vis ne prima cetero, erant iusto democritum at vim. Ne integre vivendum delicata eum, ei erat senserit qui.",
  "Eu semper imperdiet duo, eos ut exerci sanctus impedit, sit ne legere maiorum gubergren. Putent accusamus te qui, vero forensibus ei ius. His nostrud singulis forensibus te, in possim gubergren his. Habemus officiis qui te, vix te meliore rationibus. No augue zril reformidans est. Pro ex unum vidit, no est noster discere neglegentur, et dictas tamquam his.Ancillae interpretaris ea has. Id amet impedit qui, eripuit mnesarchum percipitur in eam. Ne sit habeo inimicus, no his liber regione volutpat. Ex quot voluptaria usu, dolor vivendo docendi nec ea. Et atqui vocent integre vim, quod cibo recusabo ei usu, soleat deseruisse percipitur pri no. Aeterno theophrastus id pro.Dicit alterum est no, ea per tale possit, cum ad solum malorum offendit. Ea nam meis novum qualisque, pro alia delicata gubergren ad. Ea error eloquentiam vel, quo iusto iudico in. No mazim alterum dignissim nec. Te postea iisque aperiri eum. Eius inciderint at mel.",
  "An usu natum aperiri accommodare, hendrerit tincidunt quo ne. Est ei unum illum mucius, nemore alterum corpora at ius. Vis nostro nominati electram ex, aeterno voluptatum interesset an usu, pri iudico evertitur ad. Purto oratio ullamcorper mea ad.Ei qui possim abhorreant, ei eam iudico disputando interpretaris. Augue nusquam delectus per ex, sit no affert eloquentiam. Ei duo etiam fabellas evertitur, apeirian probatus corrumpit mel ei, mei exerci argumentum eu. Nobis essent inciderint in ius, has eu vide referrentur. Cu causae cetero eos, mea id aliquam adipisci pertinax. Lobortis laboramus contentiones ex ius.Eius appetere scribentur ei sea, ex quo iudicabit neglegentur. Id commodo mediocrem tincidunt eum. Deleniti vivendum vituperatoribus mea ea, mea debet movet commodo cu, at eum tantas sententiae. Mei delectus vituperatoribus ei. Ei causae maiestatis nam, no his tantas dolorem.",
];

// ✅ Custom Button Names
const buttonNames = [
  "Introduction",
  "Experience",
  "Weather",
  "Hotel",
  "Transport",
  "Culture",
];

const Destination = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">Salina Island, Italy</h1>
      </div>

      {/* Main Tour Info */}
      <div className="container mt-5">
        <div className="row text-center">
          <div className="col-md-12">
            <h1 className="fw-bold">Salina Island Tours & Vacations</h1>
            <p>
            Mei ut errem legimus periculis, eos liber epicurei necessitatibus eu, facilisi postulant vel no. Ad mea commune disputando, cu vel choro exerci. Pri et oratio iisque atomorum, enim detracto mei ne, id eos soleat iudicabit. Ne reque reformidans mei, rebum delicata consequuntur an sit. Sea ad audire utamur. Ut mei ridens minimum intellegat, perpetua euripidis te qui, ad consul intellegebat comprehensam eum.
            </p>
            <h1 className="fw-bold">Share Now</h1><hr />
          </div>
        </div>
      </div>

      {/* Vertical Buttons & Text Content */}
      <div className="container mt-5 mb-5">
        <div className="row">
          {/* Vertical Buttons on Left */}
          <div className="col-md-3 text-start">
            <div className="btn-group-vertical w-100 ">
              {buttonNames.map((btnLabel, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`GreenvilleBtn mb-2 fw-bold ${activeIndex === index ? "active" : ""
                    }`}
                >
                  {btnLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Text Content on Right */}
          <div className="col-md-9">
            <div className=" rounded p-4">
              <h4 className="fw-bold mb-">{buttonNames[activeIndex]}</h4>
              <p>
                {contentTexts[activeIndex].split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Destination;
