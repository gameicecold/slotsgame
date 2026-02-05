import { _decorator, Component, log, sys } from 'cc';
const {ccclass, property} = _decorator;

import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { MultiPlatform } from '../../../../Script/External/MultiPlatform';

@ccclass('RichTextEvents')
export default class RichTextEvents extends Component {

    // @property(Label)
    // label: Label = null;

    // @property
    // text: string = 'hello';

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    // start () {}

    // update (dt) {}
    
    clickRichTextEvent(evt):void{

        if(evt.target.name == "agreeRT"){
            //ExternalFun.getEventCenter().emit("SHOW_AGREE_LAYER");
            log("clickRichTextEvent");
            var url = GlobalUserItem.agreementUrl;
            // sys.openURL(url);
            MultiPlatform.getInstance().callPayUrl(url)
        }
    }
    clickRichTextEvent1(evt):void{

        if(evt.target.name == "agreeRT"){
            //ExternalFun.getEventCenter().emit("SHOW_AGREE_LAYER");
            log("clickRichTextEvent1");
            var url = GlobalUserItem.policyUrl;
            MultiPlatform.getInstance().callPayUrl(url)
            // sys.openURL(url);
        }
    }

}
