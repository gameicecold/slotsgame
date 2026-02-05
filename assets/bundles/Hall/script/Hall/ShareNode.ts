import { _decorator, Component, Button, Node, Label, Sprite, log ,UIOpacity, tween} from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalTips } from "../../../../Script/External/GlobalTips";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';

@ccclass('ShareNode')
export class ShareNode extends Component {

    @property(Button)
    btnClose: Button = null;

    @property(Node)
    showLayer: Node = null;
    @property(Label)
    content: Label = null;

    @property(Node)
    layerbtn: Node = null;
    @property(Node)
    layercopy: Node = null;
    private layerType = 1;//1按钮界面，2拷贝界面
    @property(Label)
    lab_id: Label = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        //this.setLayer(1);
        this.addEvents();
        this.showLayer.active = false;
        this.content.string = "";
        var nodeAction = this.node.getChildByName("nodeAction");
        ExternalFun.openLayerAction(nodeAction, null);
        this.lab_id.string = "" + GlobalUserItem.dwSpreaderID;
        var tips = this.showLayer.getChildByName("tips");
        if(tips){
            tips.getComponent(Label).string = GlobalLanText.getStr("shareNode_str1")
        }
        //this.getUrl();
    }

    setLayer(type){
        this.layerType = type;
        if(this.layerType == 1){
            this.layerbtn.active = true;
            this.layercopy.active = false;
        }else{
            this.layerbtn.active = false;
            this.layercopy.active = true;
        }
    }

    getUrl(){
        HttpMgr.getInstance().getShareUrl(function(req){
            var ret = JSON.parse(req);
            if(ret.code == 0){
                this.content.string = ret.data.shareUrl;
                MultiPlatform.getInstance().copyToClipboard(this.content.string);
                this.showLayer.active = true;
                this.setShowAction();
            }
        }.bind(this));
    }

    addEvents(){
        this.btnClose.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
    }

    btnCallback(event){
        if(event.target == this.btnClose.node){
            AudioPlay.getInstance().playWindowSound(0);
            this.node.removeFromParent();
        }
    }

    OnClickClose(){
        // if(this.layerType == 1){
        //     AudioPlay.getInstance().playWindowSound(0);
        //     this.node.removeFromParent();
        // }else if(this.layerType == 2){
        //     this.setLayer(1);
        // }
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();
    }

    setShowAction(){
       // this.showLayer.stopAllActions();
        tween(this.showLayer).stop()
        this.showLayer.getComponent(UIOpacity).opacity = 0; 
        tween(this.showLayer.getComponent(UIOpacity))
        .to(0.2 ,{opacity:255})
        .delay(2)
        .to(0.2,{opacity:0})
        .call(()=>{
            this.showLayer.active = false;
        }).start()
        
        // var seq = sequence(fadeIn(0.2),delayTime(2),fadeOut(0.2),callFunc(function(){ 
        //     this.showLayer.active = false;
        // },this));
        // this.showLayer.runAction(seq); 
    }

    onClickopenCopy(){
        //this.setLayer(2);
        this.getUrl();
    }
    onClickFBShare(){
        log("onClickFBShare");
        HttpMgr.getInstance().getShareUrl(function(req){
            var ret = JSON.parse(req);
            if(ret.code == 0){
                var content = `Join me in ${GlobalUserItem.gameName}and play to win more`;
                MultiPlatform.getInstance().FaceBookShareURL(ret.data.shareUrl,content);
            }
        }.bind(this));
        
    }
    onClickWatchapp(){
        log("onClickWatchapp");
        HttpMgr.getInstance().getShareUrl(function(req){
            var ret = JSON.parse(req);
            if(ret.code == 0){
                var content = `Join me in ${GlobalUserItem.gameName}and play to win more`;
                MultiPlatform.getInstance().WhatsAppShareURL(ret.data.shareUrl,content);
            }
        }.bind(this));
    }

    // update (dt) {}
}