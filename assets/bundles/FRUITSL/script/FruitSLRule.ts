import { _decorator, Component } from 'cc';
const { ccclass, menu } = _decorator;

@ccclass('FruitSLRule')
@menu('Game/FruitSL/Rule')
export class FruitSLRule extends Component {

    onClose () {
        this.node.active = false; 
    }

    show () {
        this.node.active = true; 
    }

}
