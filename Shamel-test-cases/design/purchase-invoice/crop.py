import pymupdf, sys
d=pymupdf.open('purchase-invoice-design.pdf'); p=d[0]
name,x0,y0,x1,y1,w=sys.argv[1],*map(float,sys.argv[2:6]),float(sys.argv[6])
r=pymupdf.Rect(x0,y0,x1,y1); z=w/max(r.width,r.height)
pix=p.get_pixmap(matrix=pymupdf.Matrix(z,z),clip=r,alpha=False); pix.save(name); print(name,pix.width,pix.height)
