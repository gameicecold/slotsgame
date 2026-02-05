import { js, log, sys } from "cc";
let _httpTimeOut = 5;

export let SendMsg = function(options:{timeout?:number,url:string,data?:any,methods?:string,headers?:{key:string,value:string}[]},cbFunc?:(erro:boolean,data:any)=>void){
    cbFunc&&log("http url=%s request=%s",options.url,JSON.stringify(options.data));

    let hNet = new XMLHttpRequest();
    hNet.onreadystatechange = function(){
        if(hNet.readyState==4&&(hNet.status>=200&&hNet.status<400)){
            if(!!hNet["fd"]){
                clearTimeout(hNet["fd"])
                hNet["fd"] = null;
            }

            if(!!cbFunc){
                log("http url=%s response=%s",options.url,hNet.responseText);
                var dData = JSON.parse(hNet.responseText);
                cbFunc(false,dData);
            }
        }
    }

    let erroFunc = function(){
        hNet.abort();

        if(!options["cb"]){
            options["cb"] = true;

            cbFunc&&cbFunc(true,null);
        }
    }

    hNet.onerror = function(evt){
        log(js.formatStr("http erro event=%s",evt));
        if(!!hNet["fd"]){
            clearTimeout(hNet["fd"])
            hNet["fd"] = null;
        }
        erroFunc();
    }

    hNet["fd"] = cbFunc&&setTimeout(function(){
        erroFunc();
        hNet["fd"] = null;
    },options.timeout || _httpTimeOut*1000);

    let methods = options.methods || "POST";
    hNet.open(methods,options.url);
    // hNet.setRequestHeader("Content-type", "application/json;charset=utf-8");

    if (sys.isNative) {
        hNet.setRequestHeader("Accept-Encoding", "gzip,deflate");
    }

    if(!!options.headers) options.headers.forEach((header:{key:string,value:string})=>{
        hNet.setRequestHeader(header.key,header.value);
    });

    (methods=="POST")?hNet.send(JSON.stringify(options.data)):hNet.send();
}