const TOOLBOX = {
    Output: {
        color: '#629aa1',
        colorBorder: '#3a7278',
        
        items: {
            'say': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'say',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: 'Hello, World!'
                        }
                    ]
                ]
            },
            'play_sound': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'have sound'
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                        
                        {
                            type: 'options',
                            content: [
                                'play',
                                'pause',
                                'stop',
                            ],
                        },
                    ]
                ]
            },
        }
    },
    Tree: {
        color: '#8fc49c',
        colorBorder: '#6b9c77',
        
        items: {
            'script': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'script',
                        }
                    ]
                ]
            },
            'services': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'options',
                            content: [
                                'Game',
                                'Storage',
                            ],
                        },
                    ]
                ]
            },
            'set_name': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'set name of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                        {
                            type: 'text',
                            content: 'to',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'Name',
                        },
                    ]
                ]
            },
            'parent_of': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'parent of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                    ]
                ]
            },
            'set_parent': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'set parent of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                        {
                            type: 'text',
                            content: 'to',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                    ]
                ]
            },
            'spawn': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'spawn',
                        },
                        {
                            type: 'options',
                            content: [
                                'Part',
                                'Folder',
                                'Sound',
                            ],
                        },
                    ]
                ]
            },
            'clone': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'clone',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                    ]
                ]
            },
            'destroy': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'destroy',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                    ]
                ]
            },
            'find_child': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'find child of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT'
                        },
                        {
                            type: 'text',
                            content: 'with name',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'Name',
                        },
                    ]
                ]
            },
            'find_descendant': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'find descendant of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT'
                        },
                        {
                            type: 'text',
                            content: 'with name',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'Name',
                        },
                    ]
                ]
            },
        }
    },
    Part: {
        color: '#07aced',
        colorBorder: '#0b85b5',
        
        items: {
            'set_transform': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'in',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                        {
                            type: 'text',
                            content: 'set',
                        },
                        {
                            type: 'options',
                            content: [
                                'position',
                                'rotation',
                                'size',
                            ],
                        },
                        {
                            type: 'text',
                            content: 'to',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'X',
                            content: '0'
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'Y',
                            content: '0'
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'Z',
                            content: '0'
                        }
                    ]
                ]
            },
            'change_transform': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'in',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                        {
                            type: 'text',
                            content: 'change',
                        },
                        {
                            type: 'options',
                            content: [
                                'position',
                                'rotation',
                                'size',
                            ],
                        },
                        {
                            type: 'text',
                            content: 'by',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'X',
                            content: '0'
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'Y',
                            content: '0'
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'Z',
                            content: '0'
                        }
                    ]
                ]
            },
            'position': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'position',
                        },
                        {
                            type: 'options',
                            content: [
                                'x',
                                'y',
                                'z',
                            ],
                        },
                        {
                            type: 'text',
                            content: 'of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                    ]
                ]
            },
            'rotation': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'rotation',
                        },
                        {
                            type: 'options',
                            content: [
                                'x',
                                'y',
                                'z',
                            ],
                        },
                        {
                            type: 'text',
                            content: 'of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                    ]
                ]
            },
            'size': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'size',
                        },
                        {
                            type: 'options',
                            content: [
                                'x',
                                'y',
                                'z',
                            ],
                        },
                        {
                            type: 'text',
                            content: 'of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                    ]
                ]
            },
            'anchor': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'set HasPhysics',
                        },
                        {
                            type: 'text',
                            content: 'of',
                        },
                        {
                            type: 'slot',
                            slot_type: 'object',
                            name: 'OBJECT',
                        },
                        {
                            type: 'text',
                            content: 'to',
                        },
                        {
                            type: 'options',
                            content: [
                                'true', 'false'
                            ],
                        },
                    ]
                ]
            },
        }
    },
    Procedural: {
        color: '#e6b815',
        colorBorder: '#bd970f',
        
        items: {
            'repeat': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'repeat',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            content: '10',
                        }
                    ],
                    [
                        {
                            type: 'blocklist'
                        }
                    ]
                ]
            },
            'for': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'for',
                        },
                        {
                            type: 'new_var',
                            content: 'i',
                            multiple: false,
                        },
                        {
                            type: 'text',
                            content: '=',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            content: '1',
                        },
                        {
                            type: 'text',
                            content: 'to',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            content: '10',
                        },
                        {
                            type: 'text',
                            content: 'by'
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            content: '1',
                        }
                    ],
                    [
                        {
                            type: 'blocklist'
                        }
                    ]
                ]
            },
            'if': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'if',
                        },
                        {
                            type: 'slot',
                            slot_type: 'logic',
                        }
                    ],
                    [
                        {
                            type: 'blocklist'
                        }
                    ]
                ]
            },
        }
    },
    Math: {
        color: '#28bd45',
        colorBorder: '#199131',
        
        items: {
            'add': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '2'
                        },
                        {
                            type: 'text',
                            content: '+',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '2'
                        },
                    ]
                ]
            },
            'sub': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '2'
                        },
                        {
                            type: 'text',
                            content: '-',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '2'
                        },
                    ]
                ]
            },
            'mul': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '2'
                        },
                        {
                            type: 'text',
                            content: '*',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '2'
                        },
                    ]
                ]
            },
            'div': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '2'
                        },
                        {
                            type: 'text',
                            content: '/',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '2'
                        },
                    ]
                ]
            },
            'random_number': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'rng between',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '1'
                        },
                        {
                            type: 'text',
                            content: 'and',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: '10'
                        },
                    ]
                ]
            },
            'equals': {
                type: 'slot',
                sectors: [
                    [
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: ''
                        },
                        {
                            type: 'options',
                            content: [
                                '==', '!=', '<', '>', '<=', '>='
                            ],
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            name: 'VALUE',
                            content: ''
                        },
                    ]
                ]
            },
        }
    },
    Variables: {
        color: '#837bc7',
        colorBorder: '#5a5394',
        
        items: {
            'initialize_variable': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'initialize',
                        },
                        {
                            type: 'new_var',
                            /*content: 'x',*/
                            multiple: true,
                        },
                    ]
                ]
            },
            'initialize_variable_as': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'initialize',
                        },
                        {
                            type: 'new_var',
                            /*content: 'x',*/
                            multiple: true,
                        },
                        {
                            type: 'text',
                            content: 'as',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            content: '',
                        },
                    ]
                ]
            },
            'set_var_to': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'set',
                        },
                        {
                            type: 'slot',
                            slot_type: 'var',
                        },
                        {
                            type: 'text',
                            content: 'to',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            content: '',
                        },
                    ]
                ]
            },
            'change_var_by': {
                sectors: [
                    [
                        {
                            type: 'text',
                            content: 'change',
                        },
                        {
                            type: 'slot',
                            slot_type: 'var',
                        },
                        {
                            type: 'text',
                            content: 'by',
                        },
                        {
                            type: 'slot',
                            slot_type: 'text',
                            content: '',
                        },
                    ]
                ]
            },
        }
    },
}
