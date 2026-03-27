var products = JSON.parse(localStorage.getItem("products")) || [];
var editId = null;

function save(){localStorage.setItem("products",JSON.stringify(products));}

function submitForm(){
  var name=iName.value.trim(), price=+iPrice.value, stock=+iStock.value;

  if(!name) return alert("Vui lòng nhập tên sản phẩm.");
  for(var i=0;i<products.length;i++){
    if(products[i].name.toLowerCase()==name.toLowerCase() && products[i].id!=editId)
      return alert("Tên sản phẩm đã tồn tại.");
  }
  if(price<=0||isNaN(price)) return alert("Giá phải là số dương lớn hơn 0.");
  if(!Number.isInteger(stock)||stock<0) return alert("Tồn kho phải ≥ 0.");

  if(editId!=null){
    for(var i=0;i<products.length;i++){
      if(products[i].id==editId){
        products[i]={id:editId,name,price,stock}; break;
      }
    }
    alert("Cập nhật sản phẩm thành công!");
  }else{
    var id=products.length?Math.max.apply(null,products.map(function(p){return p.id;}))+1:1;
    products.push({id,name,price,stock});
    alert("Thêm sản phẩm thành công!");
  }

  save(); resetForm(); render();
}

function editProduct(id){
  editId=id;
  for(var i=0;i<products.length;i++){
    if(products[i].id==id){
      iName.value=products[i].name;
      iPrice.value=products[i].price;
      iStock.value=products[i].stock;
    }
  }
  formTitle.innerText="Chỉnh sửa sản phẩm";
  btnSubmit.innerText="Lưu thay đổi";
}

function deleteProduct(id){
  if(!confirm("Bạn có chắc muốn xóa sản phẩm không?")) return;
  for(var i=0;i<products.length;i++){
    if(products[i].id==id){products.splice(i,1);break;}
  }
  alert("Xóa sản phẩm thành công!");
  save(); render();
}

function resetForm(){
  iName.value=iPrice.value=iStock.value="";
  editId=null;
  formTitle.innerText="Thêm sản phẩm mới";
  btnSubmit.innerText="Thêm sản phẩm";
}

function render(){
  totalBadge.innerText=products.length+" sản phẩm";

  if(products.length==0){
    tbody.innerHTML="";
    emptyState.style.display="block";
    return;
  }
  emptyState.style.display="none";

  var html="";
  for(var i=0;i<products.length;i++){
    var p=products[i];
    html+=`
    <tr>
      <td>${i+1}</td>
      <td class="td-name">${p.name}</td>
      <td class="td-price">${p.price.toLocaleString()} ₫</td>
      <td class="center" style="font-weight:700">${p.stock}</td>
      <td>
        <div class="td-actions">
          <button class="btn btn-sm btn-edit" onclick="editProduct(${p.id})">✏ Sửa</button>
          <button class="btn btn-sm btn-del" onclick="deleteProduct(${p.id})">✕ Xóa</button>
        </div>
      </td>
    </tr>`;
  }
  tbody.innerHTML=html;
}

render();