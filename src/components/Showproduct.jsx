import products from "../data/products";

// 1. Phần Sản phẩm khuyến mãi (Giữ nguyên của bạn)
export default function SPKhuyenMai() {
  const spkm = products.filter(sp => sp.loai === "SPKM");

  return (
    <div className="container">
    <div className="row g-4 mb-5"> {/* Thêm g-4 để các card cách nhau ra cho đẹp */}
      <h2 className="text-uppercase text-danger">Sản phẩm khuyến mãi</h2>
      {spkm.map(sp => (
        <div className="col-md-3" key={sp.id}>
          <div className="card h-100 p-3 shadow-sm">
            <img
              className="card-img-top"
              src={`./img/${sp.hinh}`}
              alt={sp.ten}
            />
            <div className="card-body">
              <h5 className="card-title">{sp.ten}</h5>
              <p className="card-text text-primary fw-bold">{sp.gia.toLocaleString()}đ</p>
              <a href="#" className="btn btn-primary w-100">Mua Ngay</a>
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}

// 2. Phần Sản phẩm bán chạy (Đã bổ sung code)
export function SPBanChay() {
  const spbc = products.filter(sp => sp.loai === "SPBC");

  return (
    <div className="container">
    <div className="row g-4 mb-5">
      <h2 className="text-uppercase text-success">Sản phẩm bán chạy</h2>
      {spbc.map(sp => (
        <div className="col-md-3" key={sp.id}>
          <div className="card h-100 p-3 shadow-sm">
            <img className="card-img-top" src={`./img/${sp.hinh}`} alt={sp.ten} />
            <div className="card-body">
              <h5 className="card-title">{sp.ten}</h5>
              <p className="card-text text-primary fw-bold">{sp.gia.toLocaleString()}đ</p>
              <a href="#" className="btn btn-success w-100">Mua Ngay</a>
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}

// 3. Phần Sản phẩm Hot (Đã bổ sung code)
export function SPHot() {
  const sphot = products.filter(sp => sp.loai === "SPHOT");

  return (
    <div className="container">
    <div className="row g-4 mb-5">
      <h2 className="text-uppercase text-warning">Sản phẩm Hot 🔥</h2>
      {sphot.map(sp => (
        <div className="col-md-3" key={sp.id}>
          <div className="card h-100 p-3 shadow-sm border-warning">
            <img className="card-img-top" src={`./img/${sp.hinh}`} alt={sp.ten} />
            <div className="card-body">
              <h5 className="card-title">{sp.ten}</h5>
              <p className="card-text text-primary fw-bold">{sp.gia.toLocaleString()}đ</p>
              <a href="#" className="btn btn-warning w-100 text-white">Mua Ngay</a>
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}