function ListProduct(props) {
  return (
    <div className="product-card" onClick={props.onClick}>
      <h2 className="product-name">{props.name}</h2>
      <p className="product-price">
        {props.dongia.toLocaleString()} VNĐ
      </p>
    </div>
  );
}

export default ListProduct;
