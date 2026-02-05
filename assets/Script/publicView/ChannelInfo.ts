
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { PublicDefine } from "../Model/PublicDefine";
import { GlobalLanText } from "../Lan/GlobalLanText";
import { Component, _decorator,Node, Label, log } from "cc";
const {ccclass, property} = _decorator;

@ccclass("ChanelInfo")
export class  ChanelInfo extends Component {

    @property(Node)
    infoLayer: Node = null;

    @property(Label)
    lab_channel: Label = null;

    @property(Label)
    lab_versionchannel: Label = null;

    start () {

    }
    onEnable(){
        this.init();
        this.lab_channel.string = GlobalLanText.getStr("channelInfo_string1")+`${PublicDefine.MAIN_URL_HEAD}`;
        this.lab_versionchannel.string = GlobalLanText.getStr("channelInfo_string2")+`${GlobalUserItem.appkey}`;
    }
    init(){
        this.clicknum = 0;
    }
    private clicknum = 0;
    private timerOut = null;
    onClickOpen(){
        this.clearTimeOut();
        this.clicknum++;
        log("clickNum:"+this.clicknum);
        if(this.clicknum == 5){
            this.infoLayer.active = true;
            this.init();
        }
        this.timerOut = setTimeout(function(){
            this.init();
            this.clearTimeOut();
        }.bind(this),500);
    }
    clearTimeOut(){
        if(this.timerOut!=null){
            clearTimeout(this.timerOut);
            this.timerOut = null;
        }
    }

    onClickCloseInfo(){
        this.infoLayer.active = false;
        this.clearTimeOut();
    }


}
