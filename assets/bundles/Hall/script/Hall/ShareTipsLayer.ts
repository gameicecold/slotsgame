// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Button, Label ,Node, log, Sprite, v3} from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { HallHttpDataMgr } from "../External/HallDataMgr";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';
// // inivte & earn 分享提示界面（shareTips.perfab）

@ccclass('ShareTipsLayer')
export class ShareTipsLayer extends Component {

    @property(Node)
    imgbg: Node | null = null;

    @property(Button)
    btnInvite: Button | null = null;
    @property(Button)
    btnClose: Button | null = null;
   // @property(Label)
   // shareTipNum:Label = null;
    @property(Label)
    share_num:Label | null = null;
    @property(Label)
    share_per:Label | null = null;
    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.initLanguage()
    }
    start () { 
        this.btnInvite.node.on(Node.EventType.TOUCH_END, this.onClickInvite, this); 
        this.btnClose.node.on(Node.EventType.TOUCH_END, this.onClickClose, this);
        if(HallHttpDataMgr.getInstance().inviteInfo){
            this.share_per.string = HallHttpDataMgr.getInstance().inviteInfo.commissionRate + "%"
            this.share_num.string = ExternalFun.formatNumber(Number(HallHttpDataMgr.getInstance().inviteInfo.firstInstallBonus));
        }
    }
    initLanguage(){
        if(GlobalLanText.getLanguage() == "India" ){
            let lbshareNumPos = this.share_num.node.getPosition()
            this.share_num.node.setPosition(v3(lbshareNumPos.x-80,lbshareNumPos.y,lbshareNumPos.z))

            let lbsharePerPos = this.share_per.node.getPosition()
            this.share_per.node.setPosition(v3(lbsharePerPos.x-30,lbsharePerPos.y-5,lbsharePerPos.z))     
        }else if(GlobalLanText.getLanguage() == "Indonesia" ){
            let lbshareNumPos = this.share_num.node.getPosition()
            this.share_num.node.setPosition(v3(lbshareNumPos.x-55,lbshareNumPos.y,lbshareNumPos.z))

            let lbsharePerPos = this.share_per.node.getPosition()
            this.share_per.node.setPosition(v3(lbsharePerPos.x-20,lbsharePerPos.y-5,lbsharePerPos.z))            
        }else if(GlobalLanText.getLanguage() == "Brazil"){
            //默认位置
        }
    }
    initRemote(){
        ExternalFun.delayDisplayWindow(this.node,"ShareTipsLayer")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_refergo = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/refergo/" 
        //
        let url_1 =  url_refergo+"pic_invitenow.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.imgbg.getComponent(Sprite))
        let url_2 =  url_refergo+"btn_invitenow.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.btnInvite.node.getChildByName("btn_invitenow").getComponent(Sprite))
    }
    protected onDisable(): void { 
        ExternalFun.getEventCenter().targetOff(this);
    }
   // 邀请按钮
    onClickInvite(){
        this.node.removeFromParent();
        ExternalFun.getEventCenter().emit("Add_ShareLayer");
    }
   // 关闭按钮
    onClickClose(){
        this.node.removeFromParent();

        ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
    }
   // update (dt) {}
}