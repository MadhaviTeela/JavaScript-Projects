jQuery.fn.display = function(){
     return this.each(function(){
       // alert('Element name :'+$(this).prop('tagName'));
       //alert('Element name :'+$(this).prop('href'));
       //If href exists it show,if it doesn't exists it returns undefined
       alert('Content of every element :'+$(this).text());
      
     });
};