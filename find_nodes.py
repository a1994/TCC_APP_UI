import json

with open('figma-mcp-server/images/test-pages/_screens-structure.json') as f:
    data = json.load(f)

def find_nodes(node, depth=0):
    nid = node.get('id','')
    if nid.startswith('384:'):
        print('  '*depth + f"{nid} | {node.get('name','')} | {node.get('type','')}")
    for child in node.get('children', []):
        find_nodes(child, depth+1)

find_nodes(data)
