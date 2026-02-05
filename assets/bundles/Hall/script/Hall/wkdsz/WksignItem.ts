import { _decorator, Component, Label, Node } from 'cc';

import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

const {ccclass, property} = _decorator;

@ccclass('WksignItem')
export class WksignItem extends Component {

    @property(Label)
    numday: Label = null;

    @property(Node)
    pbuluecirc: Node = null;
    @property(Node)
    goutcl: Node = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

    }

    initsel(num,bgou){
        this.numday.string =GlobalLanText.getStr("wksignItem_string1")+num;
        this.goutcl.active = bgou;
    }
    setblue(bsktrye){
        this.pbuluecirc.active = bsktrye;
    }

    // update (dt) {}
}
