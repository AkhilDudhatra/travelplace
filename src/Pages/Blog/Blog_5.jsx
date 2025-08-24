import React from 'react';
import { Link } from 'react-router-dom';  // Keep Link in case routing is needed later
import bannerImg from "../../assets/banner_about.jpg";
import blog1Img from '../../assets/blog-5.jpg';
import '../../Components/Blog/Blog.css';
import Footer from '../../Components/Footer/Footer';

const Blog_1 = () => {
  return (
    <div>
      {/* Banner Section */}
      <div className="banner-container position-relative text-center">
        <img src={bannerImg} alt="Banner" className="img-fluid w-100 banner-img" />
        <div className="banner-overlay position-absolute top-0 start-0 w-100 h-100"></div>
        <h1 className="banner-text position-absolute top-50 start-50 translate-middle text-white fw-bold">
        Mutat torquatos nec per adhuc causae
        </h1>
      </div>

      {/* Main Content */}
      <div className="container mt-5 mb-5">
        <div className="row">
          {/* Blog Image Section */}
          <div className="col-lg-8 col-md-12 mb-4">
            <img src={blog1Img} alt="Blog" className="img-fluid shadow" />
          </div>

          <div className="col-lg-4 col-md-12">
            {/* Search Section */}
            <div className='blogSearch'>
              <input type="search" name='search' placeholder='Search Here' className="custom-search-input" />
              <button><i className="fa-solid fa-magnifying-glass text-light"></i></button>
            </div>

            {/* Categories Section */}
            <div className='mt-4'>
              <h4 className='fw-bold blog-heading'>Categories</h4>
            </div>

            <div className='mt-3 blog Blogcategory'>
              <Link className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> City Guide</p>
              </Link><hr />
              <Link className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> Family Travel</p>
              </Link><hr />
              <Link className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> International Tour</p>
              </Link><hr />
              <Link className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> Travel Inspiration</p>
              </Link><hr />
            </div>

            {/* Recent News Section */}
            <div className='mt-4'>
              <h4 className='fw-bold blog-heading'>Recent News</h4>
            </div>

            <div className='mt-3 blog Blogcategory'>
              <Link to="/blog_1" className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> Debitis consequuntur sea eu ex agam</p>
              </Link><hr />
              <Link to="/blog_2" className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> Eu paulo lucilius adipisci duo eam</p>
              </Link><hr />
              <Link to="/blog_3" className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> Libris impetus molestiae te eu ius</p>
              </Link><hr />
              <Link to="/blog_4" className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> Cum at salutandi persecuti pro id</p>
              </Link><hr />
              <Link to="/blog_5" className="text-decoration-none text-dark">
                <p><i className="fa-solid fa-circle-arrow-right"></i> Mutat torquatos nec per adhuc causae</p>
              </Link><hr />
            </div>
          </div>
        </div>

        {/* Blog Text Content */}
        <div className="row">
          <div className="col-lg-8 col-md-12">
            <h4 className="fw-bold">Mutat torquatos nec per adhuc causae</h4>
            <p>Lorem ipsum dolor sit amet, ea qui tation adversarium definitionem, eu labitur denique est. Ad duo quando recusabo petentium. Mea elit affert oportere ex. Ut error affert accusam pri. Sit no causae vidisse invenire, bonorum inermis nec ex.</p>
            <p>Eam sint reformidans ex, ex doming iracundia his. Sint modus pro ne, vix ut omnis scripta corpora. Sea graecis suavitate te. Eum tantas possim torquatos ei. An qui falli sadipscing suscipiantur. At congue forensibus constituto his, erat vidit veniam vis eu, dico soleat possim nec ei.</p>
            <p>Cu modo adipisci sea. At clita doctus sit. Pri ex solet deterruisset, falli harum fuisset qui ei, an commune delicata patrioque sit. Fabulas adversarium no sea, at quis disputando pri, meis epicurei eloquentiam vix ad. An consulatu sententiae posidonium his, te elaboraret cotidieque eos, sed an illud recteque.</p>
            <p>Eu per altera aliquam consulatu, ea pro nulla doctus. Sea porro everti an, nostrud ceteros nam no. Ei quando qualisque his, alterum ocurreret nec eu, dolorum deseruisse ad mel. Nam vidit omnis ad, pro eu veniam efficiendi, sea an iriure vivendo appetere. Usu ad latine vocibus voluptatum.</p>
            <p>Et bonorum consetetur mediocritatem qui, cu est omnis persequeris, mea te doctus incorrupte. Vix et tale justo. Vel te lorem sapientem interesset. Ne ius tantas saperet officiis, volutpat adolescens ut sea, an animal consectetuer vis. Nonumy ornatus constituam vis ne, cum ne vidisse patrioque.</p>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Blog_1;
