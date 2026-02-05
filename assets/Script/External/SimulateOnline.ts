
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { _decorator } from "cc";
import { tagGameKindItem, tagGamelevelOption } from "../Head/CMD_Logon";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { ExternalFun } from "./ExternalFun";


export  class SimulateOnline {
    private static instance: SimulateOnline;
    //作为全局 安卓调用
    public static getInstance(): SimulateOnline {
        if (!this.instance) {
            this.instance = new SimulateOnline();
            this.instance.startCheck(null);
        }
        return this.instance;
    }

    initConf(){
        this.conf[0] = {min:200}
    }

    getMaxMin(serverId){
        var max = 0;
        var min = 0;
        if(serverId>=0&&serverId<=2){
            min = 200;
            max = 2000;
        }else if(serverId == 3){
            min = 100;
            max = 500;
        }else if(serverId == 4){
            min = 50;
            max = 300;
        }else if(serverId >= 5){
            min = 10;
            max = 200;
        }
        return {max:max,min:min};
    }

    private conf:Object = Object.create(null);
    private onlineArr:number[] = [];
    private onlineMap:Object = null;
    private onlineAllnum:number = 0;
    private timer = null;

    public getNum(serverLevel){
        var level = this.onlineMap[serverLevel]?this.onlineMap[serverLevel]:0
        return level;
    }
    public getOnlineAllNum(){
        return this.onlineAllnum;
    }

    public startCheck(arr){
        if(!this.onlineMap){
            this.onlineMap = Object.create(null);
        }
        this.simuOnlineLogic(arr);
        this._timer = setInterval(this.simuOnlineLogic.bind(this),30*1000);
        // if(!this.timer){
        //     this.timer = setInterval(this.simuOnlineLogic.bind(this),3,arr);
        // }
    }
    public getRoomIdList(){
        let arr = [];
        for(let i=0;i<GlobalUserItem.listRoomInfo.length;i++){
            let roomInfo:tagGamelevelOption = GlobalUserItem.listRoomInfo[i];
            let name = roomInfo.dwKindID + "_"+ (roomInfo.wServerLevel + roomInfo.wServerType * 10000);
            arr.push(name);
        }
        return arr;
    }

    public simuOnlineLogic(list=null){
        let arr = this.getRoomIdList();
        if(!arr||arr.length==0)return;
        for(var i=0;i<arr.length;i++){
            var mid = arr[i];
            var kindlist = mid.split('_');
            var serverId = Number(kindlist[1]);
            if(this.onlineMap[mid]){
                var curOnlineNum = this.onlineMap[mid];
                var changeMax = Math.floor(this.onlineMap[mid]/10+1);
                var ran = Math.floor(Math.random()*changeMax);
                var level = Math.floor((serverId%10000)/100);
                var info = this.getMaxMin(level);
                var max = info.max;
                var min = info.min;
                //if(curOnlineNum>=min+ran&&curOnlineNum<=max-10)
                var newNum = 0;
                if(curOnlineNum<min+ran){
                    newNum = curOnlineNum+ran;
                }else if(curOnlineNum>=max-ran){
                    newNum = curOnlineNum-ran;
                }else{
                    //一半概率加减
                    var operNum = Math.random();
                    var isAdd = (operNum>=0&&operNum<=0.5)?true:false
                    if(isAdd)newNum = curOnlineNum+ran;
                    else newNum = curOnlineNum-ran;
                }
                this.onlineMap[mid] = newNum;
            }else{
                var ran = 0;
                var level = Math.floor((serverId%10000)/100);
                var info = this.getMaxMin(level);
                ran = this.getRandomNum(info.min,info.max);
                this.onlineMap[mid] = ran;
            }
        }

        var all = 0;
        for(var i=0;i<arr.length;i++){
            // var serverId = arr[i];
            var mid = arr[i];
            var kindlist = mid.split('_');
            var serverId = Number(kindlist[1]);
            if(this.onlineMap[mid])all+=this.onlineMap[mid];
        }
        var allMax = Math.floor(all*1.5+1);
        var allMin = all;
        this.onlineAllnum = this.getRandomNum(allMin,allMax);
    }
    
    private getRandomNum(min,max){
        var ran = 0;
        ran = Math.floor(Math.random()*(max-min+1))+min;
        return ran;
    }

    //////////////////////////////////////////////online///////////////////////////////////////////
    private _timer = null;
    private _timer_practice = null;
    public _onlineMap2 = null;
    getKindName(dwKindID,isPractice){
        var name = "";
        if(isPractice){
            name = `${dwKindID}_pra`;
        }else{
            name = `${dwKindID}_reg`;
        }
        return name;
    }
    startOnline(){
        if(!this._onlineMap2){
            this._onlineMap2 = Object.create(null);
        }

        if(!GlobalUserItem._onlineNameRegularMap || !GlobalUserItem._onlineNamePracticeMap){
            GlobalUserItem._onlineNameRegularMap = Object.create(null);
            GlobalUserItem._onlineNamePracticeMap = Object.create(null);
            for(let i=0;i<GlobalUserItem.listRoomInfo.length;i++){
                var info:tagGamelevelOption = GlobalUserItem.listRoomInfo[i];
                var name = "";
                if(GlobalUserItem.isPractice(info)){
                    name = this.getKindName(info.dwKindID,true);
                    if(!GlobalUserItem._onlineNamePracticeMap[name]){
                        GlobalUserItem._onlineNamePracticeMap[name]=1;
                    }
                }else{
                    name = this.getKindName(info.dwKindID,false);
                    if(!GlobalUserItem._onlineNameRegularMap[name]){
                        GlobalUserItem._onlineNameRegularMap[name]=1;
                    }
                }
                
            }
        }
        
        if(!this._timer){
            this.onlineLogic("regular",GlobalUserItem._onlineNameRegularMap);
            this.createTimer("regular",GlobalUserItem._onlineNameRegularMap,20,30);
        }
        
        if(!this._timer_practice){
            this.onlineLogic("practice",GlobalUserItem._onlineNamePracticeMap);
            this.createTimer("practice",GlobalUserItem._onlineNamePracticeMap,25,15);
        }
        ExternalFun.getEventCenter().emit("MSG_ONLINENUM","regular");
        ExternalFun.getEventCenter().emit("MSG_ONLINENUM","practice");
    }
    createTimer(key,arr,startvalue,ranvalue){
        var rand = startvalue+Math.random()*ranvalue;
        if(key == "regular"){
            this.onlineLogic(key,arr);
            this._timer =  setTimeout(()=>{
                this.createTimer(key,arr,startvalue,ranvalue);
            },rand*1000);
        }else{
            this.onlineLogic(key,arr);
            this._timer_practice = setTimeout(()=>{
                this.createTimer(key,arr,startvalue,ranvalue);
            },rand*1000);
        }
        
    }

    onlineLogic(practiceType,arr){
        for(var key in arr){
            if(this._onlineMap2[key]){
                var curOnlineNum = this._onlineMap2[key];
                // var changeMax = Math.floor(this._onlineMap2[key]/10+1);
                var changeMax = 10;
                var ran = Math.floor(Math.random()*changeMax);
                var info = this.getMaxMin_online(practiceType);
                var max = info.max;
                var min = info.min;
    
                var newNum = 0;
                if(curOnlineNum<min+ran){
                    newNum = curOnlineNum+ran;
                }else if(curOnlineNum>=max-ran){
                    newNum = curOnlineNum-ran;
                }else{
                    //一半概率加减
                    var operNum = Math.random();
                    var isAdd = (operNum>=0&&operNum<=0.5)?true:false
                    if(isAdd)newNum = curOnlineNum+ran;
                    else newNum = curOnlineNum-ran;
                }
                this._onlineMap2[key] = newNum;
            }else{
                var info = this.getMaxMin_online(practiceType);
                var ran = this.getRandomNum(info.min,info.max);
                this._onlineMap2[key] = ran;
            }
        }
        
        ExternalFun.getEventCenter().emit("MSG_ONLINENUM",practiceType);
    }
    getMaxMin_online(key){
        if(key == "regular"){
            return {max:10000,min:5000};
        }else if(key == "practice"){
            return {max:100,min:30};
        }
    }
    ///////////////////////////////////////////////////////////////////////////////////////////////
}
