 let title =document.getElementById('title');
 let description =document.getElementById('description');
 let priority =document.getElementById('priority');
 let status =document.getElementById('status');
 let submit =document.getElementById('submit');





 //create product
 let datapro;
if (localStorage.product != null) {
     
     datapro=JSON.parse(localStorage.product)
  
}else{
      datapro =[];
}



 submit.onclick=function(){
     
      let newpro={
        title:title.value,
        description:description.value,
        priority:priority.value,
        status:status.value,
   
      
      }

  
  
      datapro.push(newpro);
      localStorage.setItem('product',JSON.stringify(newpro))
      console.log(newpro)
      cleardata()
      showdata()


 }

 //clear

    function cleardata(){
      title.value='';
      description.value='';
      priority.value='';
      status.value='';
    }
// read 

function showdata(){
  let table='';
  for (let i = 0; i < datapro.length; i++) {
    table+=`
           <tr> 
          <td>${datapro[i].title}</td>
          <td>${datapro[i].description}</td>
          <td>${datapro[i].priority} </td>
          <td>${datapro[i].status}</td>
          <td><button id="update">Update</button></td>
          <td><button onclick="deletedata(${i})" id="delete">Delete</button></td>
          </tr> 
          `
  }

      document.getElementById('tbody').innerHTML=table;
}

showdata()

//delete

function deletedata(i) {
  datapro.splice(i,1);
  localStorage.product=JSON.stringify(datapro)

}
