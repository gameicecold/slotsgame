import { _decorator, Component, Node, Label } from 'cc';
const {ccclass, property} = _decorator;

@ccclass('ShaGainItem')
export class ShaGainItem extends Component {
    @property(Node)
    hscomlte: Node | null = null;
    @property(Node)
    enagaet: Node | null = null;
    @property(Node)
    sdkad: Node | null = null;
    @property(Label)
    prcnum: Label | null = null;
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    start () {

    }
    initStatus(status,num){
        this.setEnage(false);
        this.setHasGain(false);
        if(status == "hasgain"){
            this.setHasGain(true);
        }else if(status == "egain"){
            this.setEnage(true);
        }else if(status == "nogain"){

        }
        this.prcnum.string = ""+num;
    }
    setEnage(isShow){
        this.enagaet.active = isShow;
    }
    setHasGain(isShow){
        this.hscomlte.active = isShow;
    }
   // update (dt) {}
}