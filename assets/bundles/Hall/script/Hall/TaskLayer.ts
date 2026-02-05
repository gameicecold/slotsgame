import { _decorator, Component, Node, Label, Toggle, log, instantiate } from 'cc';
const {ccclass, property} = _decorator;

import { taskItem } from "./Item/taskItem"
// import { time } from "console";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { tagTaskParameter } from "../../../../Script/Head/CMD_GameServer";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";

@ccclass('TaskLayer')
export default class TaskLayer extends Component {
    @property
    text: string = 'hello';
    @property(Node)
    toggleContain: Node | null = null;
    @property(Node)
    content: Node | null = null;
    @property(Node)
    taskItem: Node | null = null;
    @property(Label)
    lab_time: Label | null = null;
    private roomType:number;
    private roomList:[] = [];
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    start () {
        this.roomType = PublicDefine.wKingID_TeenPatti;
        for(var i=0;i<this.toggleContain.children.length;i++){
            var toggle = this.toggleContain.children[i].getComponent(Toggle);
            if(toggle){
                var checkEventHandler = new Component.EventHandler();
                checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
                checkEventHandler.component = "TaskLayer"
                checkEventHandler.handler = "OnToggleGame";
                checkEventHandler.customEventData = "";
                toggle.checkEvents.push(checkEventHandler);
            }

        }
        ExternalFun.getEventCenter().on("TASK_INFO_RESULT",this.getTaskList,this);
        this.OnOpenTask();

        this.updateNowTime(0);
        this.schedule(this.updateNowTime,1);
    }
    updateNowTime(delt){
        log("updateNow");
        var date = new Date();
        date.setHours(23);
        date.setMinutes(59);
        date.setSeconds(59);
        var tomTime = date.getTime();
        var date2 = new Date();
        var nowTime = date2.getTime();
        var time = (tomTime-nowTime);
        var date3 = new Date(time);
        var h = (date3.getHours()-8+24)%24;
        var strH = h < 10 ? "0" + h : "" + h;
        var minute = date3.getMinutes();
        var strMinute = minute < 10 ? "0" + minute : "" + minute;
        var second = date3.getSeconds();
        var strSecond = second < 10 ? "0" + second : "" + second;
        var timeStr = `${strH}:${strMinute}:${strSecond}`;

       //var timeStr = this.getFormatTime();
        this.lab_time.string = timeStr;
    }
    getFormatTime(){
        var timeStr = "";
        var date = new Date();
        var h = date.getHours();
        var strH = h < 10 ? "0" + h : "" + h;
        var minute = date.getMinutes();
        var strMinute = minute < 10 ? "0" + minute : "" + minute;
        var second = date.getSeconds();
        var strSecond = second < 10 ? "0" + second : "" + second;
        timeStr = `${strH}:${strMinute}:${strSecond}`;
        return timeStr;
    }
    onDisable(){
        ExternalFun.getEventCenter().targetOff(this);
    }
    getRoomListByType(type){
        var list = [];
        for(var i=0;i<this.roomList.length;i++){
            var info  = this.roomList[i]as tagTaskParameter;
            if(type == info.dwKindID){
                list.push(info);
            }
        }
        return list;
    }
    createListByType(type){
        this.content.removeAllChildren();
        var list = this.getRoomListByType(type);
        for(var i=0;i<list.length;i++){
            var pre = instantiate(this.taskItem);
            pre.active = true;
            this.content.addChild(pre);
            var info = list[i] as tagTaskParameter;
            var taskItemSp = pre.getComponent(taskItem);
            taskItemSp.initData(info);
        }
    }
    getTaskList(data){
        log("getTaskList",data);
        this.roomList = data;
        this.createListByType(this.roomType);
    }
    OnToggleGame(event){
        log("OnToggleGame");
        if(event.target.name == "toggle_tp"){
            this.roomType = PublicDefine.wKingID_TeenPatti;
        }else if(event.target.name == "toggle_cb"){
            this.roomType = PublicDefine.wKingID_CallBreak;
        }
        this.createListByType(this.roomType);
    }
    OnOpenTask(){
        GameFrameEngine.getInstance().onTaskLoad();
    }
    onClickClose(){
        this.node.removeFromParent();
    }
//    // update (dt) {}
}