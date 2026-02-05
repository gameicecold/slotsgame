import { _decorator, Component } from 'cc';
const { ccclass, menu } = _decorator;

@ccclass('GoldTigerRule')
@menu('Game/GoldTiger/Rule')
export class GoldTigerRule extends Component {

    onClose () {
         this.node.active = false; 
    }

    show (isPayTable: any = false) {
        this.node.active = true; 
        if (isPayTable) { 
            this.node.getChildByName("paytablePanel").active = true; 
            this.node.getChildByName("panel").active = false; 
        } else { 
        } 
    }

}
