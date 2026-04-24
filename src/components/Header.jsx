import{ Link} from "react-router-dom";

export default function Header() {
  return (
    <>
      <div>
        <div className="row">
          <header>
            <div className="row frame-header">
              <div className="row">
                <div className="col-md-4 cch text-center">HOTLINE: 0985608947</div>
                <div className="col-md-4 cch text-center"></div>
                <div className="col-md-4 cch text-center">
                  <button className="btn btn-info" type="button">
                    <i className="bi bi-cart ">Giỏ Hàng</i>
                  </button>
                  <button className="btn btn-primary" id="btn-login">
                    Đăng nhập
                  </button>
                </div>
              </div>
            </div>
          </header>
        </div>
        <div className="container">
          <div className="row">
            <nav className="navbar navbar-expand-sm navbar-dark bg-success">
              <div className="container-fluid">
                <a className="navbar-brand" href="javascript:void(0)">
                  <img
                    alt=""
                    src="./img/banner_1.png"
                    style={{
                      width: "40px",
                    }}
                  />
                </a>
                <button
                  className="navbar-toggler"
                  data-bs-target="#mynavbar"
                  data-bs-toggle="collapse"
                  type="button">
                  <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="mynavbar">
                  <ul className="navbar-nav me-auto">
                    <li className="nav-item">
                      <Link className="nav-link" to="/Index">Trang chủ</Link>
                    </li>
                    <li className="nav-item">
                       <Link className="nav-link" to="/gioithieu">Giới thiệu</Link>
                    </li>
                    <li className="nav-item">
                       <Link className="nav-link" to="/sanpham">Sản phẩm</Link>
                      
                    </li>
                    <li className="nav-item">
                     <Link className="nav-link" to="/tintuc">Tin tức</Link>
                      
                    </li>
                    <li className="nav-item">
                       <Link className="nav-link" to="/lienhe">Liên hệ</Link>
                      
                    </li>
                  </ul>
                  <form className="d-flex">
                    <input
                      className="form-control me-2"
                      placeholder="Search"
                      type="text"
                    />
                    <button className="btn btn-primary" type="button">
                      Search
                    </button>
                  </form>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
