import { _decorator, Component, Node, Label, ProgressBar, Button, Sprite } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../../Script/External/MultiPlatform";
import { tagTaskParameter, CMD_TaskResult } from "../../../../../Script/Head/CMD_GameServer";
import { GameFrameEngine } from "../../../../../Script/Model/GameFrameEngine";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

@ccclass('TaskItem')

export class taskItem extends Component {

    @property(Node)
    bgNode: Node = null;
    @property(Label)
    lab_dec: Label = null;
    @property(ProgressBar)
    progressBar: ProgressBar = null;
    @property(Label)
    lab_progressNum: Label = null;
    @property(Label)
    lab_score: Label = null;
    @property(Button)
    btnGo: Button = null;
    @property(Button)
    btnGet: Button = null;
    @property(Sprite)
    sprComplete: Sprite = null;

    
    private _info:tagTaskParameter = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        ExternalFun.getEventCenter().on("TASK_TAKE_REWARD",this.TaskResult,this);
    }
    onDisable(){
        ExternalFun.getEventCenter().targetOff(this);
    }

    initData(data:tagTaskParameter){
        this._info = data;
        this.setDec(data.szTaskName);
        this.setProgress(data.wTaskProgress,data.wTaskObject);
        this.setSocre(data.szTaskDescribe);
        this.setStatus(data.cbTaskStatus);
    }

    setDec(dec){
        this.lab_dec.string = dec;
    }
    setBgNode(index){
        var number = index%2;
        // for(var i=0;i<this.bgNode.children.length;i++){
        //     var child = this.bgNode.children[i];
        //     child[i].active = number == 1;
        // }
        var child0 = this.bgNode.children[0];
        var child1 = this.bgNode.children[1];
        child0.active = number == 1;
        child1.active = !(number == 1);
    }
    setProgress(num,maxNum){
        this.progressBar.progress = num/maxNum;
        this.lab_progressNum.string = `${num}/${maxNum}`;
    }
    setSocre(score){
        this.lab_score.string = ""+score;
    }

    setStatus(status){
        if(status == 0){
            this.btnGo.node.active = true;
            this.btnGet.node.active = false;
            this.sprComplete.node.active = false;
        }else if(status == 1){
            this.btnGo.node.active = false;
            this.btnGet.node.active = true;
            this.sprComplete.node.active = false;
        }else if(status == 2){
            this.btnGo.node.active = false;
            this.btnGet.node.active = false;
            this.sprComplete.node.active = true;
        }
    }

    onClickGo(){
        var roomInfo = GlobalUserItem.getMinRoomInfoByKindID(this._info.dwKindID,this._info.wServerLevel);
        if(roomInfo)
        GameFrameEngine.getInstance().sendLoginRoom(roomInfo);
        MultiPlatform.getUMEvent().UMAppEvent("TaskGoClick");
    }
    onClickGet(){
        GameFrameEngine.getInstance().onTaskReward(this._info.wTaskID);
        MultiPlatform.getUMEvent().UMAppEvent("TaskGetClick");
    }

    TaskResult(data:CMD_TaskResult){
        if(this._info.wTaskID == data.wTaskID){
            if(data.bSuccessed){
                //ExternalFun.getTipLayer().showTip("succeed",null,1);
                ExternalFun.getToastLayer().showToast(2,`${GlobalUserItem.getCurrentTagStr()}${data.lAwardScore}${GlobalLanText.getStr("taskItem_str1")}`);
                this.setStatus(2);
            }else{
                //ExternalFun.getTipLayer().showTip("falure",null,1);
                ExternalFun.getToastLayer().showToast(2,data.szNotifyContent);
            }
        }
        
    }

    // update (dt) {}
}
