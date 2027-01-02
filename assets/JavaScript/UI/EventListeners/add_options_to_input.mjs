import extract_labels_values from '../Common/Functions/ine_processing.mjs';
import get_from_requests_storage from '../../Storage/RequestsStorage.mjs';
import ctx from '../Common/Functions/ctx_processing.mjs';
import id_generator from '../Common/Functions/id_generator.mjs';
import Logger from '../../Logger/logger.mjs';
import mostrar_notificacion from "../Notifiers/simple_notifier.mjs"

function get_valid_options(obj_type, obj_depend, op_id = null){
    const data = get_from_requests_storage(obj_type, obj_depend, op_id);
    const options = extract_labels_values(data);
    return options;
}


const logger = new Logger();
function add_options_to_input(client_dummy_storage){

    const input_output_map = {
        'Operacion': ['Variable', 'Tabla'],
        'Variable': ['Valor']
    }


    const input_ = client_dummy_storage['last_update'];
    const op_id = client_dummy_storage["last_update_op"]
    const id_ = input_['Id'];

    logger.log(
        'Adding option to input',
        ['Function', 'add_options_to_input'],
        'Info',
        [input_]
    );

    let output_id;
    let row_lv2;
    let options;
    if (input_['Input Type'] === 'Operacion'){row_lv2 = 1;}
    else {row_lv2 = id_['Fila Nivel 2'];}
    for (let output_type of input_output_map[input_['Input Type']]){

        if (output_type === 'Tabla'){row_lv2 = '';}
        output_id = id_generator(
            'Input', output_type, 'Dropdown',
            id_['Fila Nivel 1'],
            row_lv2
        )
        options = get_valid_options(output_type, input_['Valor'], op_id);
        if (options.length === 0){
            mostrar_notificacion("No hay resultados para la " + input_["Input Type"] + " que acaba de seleccionar.")
        }
        dash_clientside.set_props(output_id, {'options': options});
    }
    var patch = new dash_clientside.Patch;
    const patch_ = patch.assign(['last_update'], -1).build();
    return patch_;
}


window.dash_clientside = Object.assign(
    {},
    window.dash_clientside, {
        'add_options_to': {
            'add_options_to_input': add_options_to_input,
        }
    }
);
