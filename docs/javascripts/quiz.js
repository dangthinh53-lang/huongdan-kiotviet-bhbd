
function renderQuiz(){
  var box=document.getElementById("quiz"), dataEl=document.getElementById("quiz-data");
  if(!box||!dataEl||box.dataset.ready) return; box.dataset.ready=1;
  var Q=JSON.parse(dataEl.textContent), L="ABCD", h="";
  Q.forEach(function(x,i){
    h+='<div class="qz" id="qz'+i+'"><p class="qz-q"><b>Câu '+(i+1)+'.</b> '+x.q.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")+'</p>';
    x.o.forEach(function(o,k){ h+='<label class="qz-o"><input type="radio" name="q'+i+'" value="'+k+'"> <b>'+L[k]+'.</b> '+o+'</label>'; });
    h+='<p class="qz-why" hidden></p></div>';
  });
  h+='<p><button class="md-button md-button--primary" id="qz-submit">Nộp bài</button> <button class="md-button" id="qz-reset">Làm lại</button></p><div id="qz-result"></div>';
  box.innerHTML=h;
  document.getElementById("qz-submit").onclick=function(){
    var ok=0, miss=0;
    Q.forEach(function(x,i){
      var el=document.getElementById("qz"+i), sel=el.querySelector("input:checked"), why=el.querySelector(".qz-why");
      el.classList.remove("ok","bad");
      if(!sel){miss++; el.classList.add("bad");}
      else if(+sel.value===x.a){ok++; el.classList.add("ok");}
      else el.classList.add("bad");
      why.hidden=false;
      why.innerHTML=(sel&&+sel.value===x.a?"✅ Đúng. ":"❌ Đáp án đúng: <b>"+L[x.a]+"</b>. ")+x.why+(x.link?' <a href="../'+x.link.replace(/\.md$/,"/")+'">Xem tài liệu '+x.doc+'</a>':"");
    });
    var pct=Math.round(ok*100/Q.length), pass=pct>=80;
    document.getElementById("qz-result").innerHTML='<div class="admonition '+(pass?"success":"failure")+'"><p class="admonition-title">'+(pass?"ĐẠT":"CHƯA ĐẠT")+': '+ok+'/'+Q.length+' câu ('+pct+'%)</p><p>'+(miss?miss+' câu chưa chọn. ':'')+(pass?'Bạn đã nắm các quy định chính.':'Xem lại các câu sai và tài liệu liên quan rồi làm lại.')+'</p></div>';
    document.getElementById("qz-result").scrollIntoView({behavior:"smooth"});
  };
  document.getElementById("qz-reset").onclick=function(){ box.dataset.ready=""; renderQuiz(); window.scrollTo(0,box.offsetTop-80); };
}
if(window.document$) document$.subscribe(renderQuiz); else document.addEventListener("DOMContentLoaded",renderQuiz);
