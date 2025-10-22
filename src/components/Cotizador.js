import { useState } from "react";
import { Col, Container, Row, Table } from "react-bootstrap";

function Cotizador() {

    const [precioCpu, setPrecioCpu] = useState("");
    const [precioGpu, setPrecioGpu] = useState("");
    const [cantidadRam, setCantidadRam] = useState("");
    const [garantia, setGarantia] = useState("");
    const [descuento, setDescuento] = useState("");

    const precioCpuNum = parseFloat(precioCpu) || 0;
    const precioGpuNum = parseFloat(precioGpu) || 0;
    const descuentoNum = parseFloat(descuento) || 0;

    const subtotal =
        precioCpuNum + precioGpuNum;

    const iva = subtotal * 0.19;

    const total = subtotal + iva - descuentoNum;

    return (
        <div>
            <Container className="cotizador-container">
                <Row className="encabezado-cotizador align-items-center">
                    <Col lg={12}>
                        <h1>DEMO:</h1>
                        <h2>Cotizador de Componentes</h2>
                    </Col>
                </Row>
                <Row className="align-items-center justify-content-center">
                    <Col lg={6}>
                        <Row>
                            <label htmlFor="precio-cpu">Precio CPU</label>
                            <input
                                type="text" id="precio-cpu" name="precio-cpu"
                                onChange={(e) => setPrecioCpu(e.target.value)} />
                        </Row>
                        <Row>
                            <label htmlFor="precio-gpu">Precio GPU (por módulo)</label>
                            <input type="text" id="precio-gpu" name="precio-gpu"
                                onChange={(e) => setPrecioGpu(e.target.value)} />
                        </Row>
                        <Row>
                            <label htmlFor="cantidad-ram">Cantidad módulos RAM</label>
                            <input type="text" id="cantidad-ram" name="cantidad-ram"
                                onChange={(e) => setCantidadRam(e.target.value)}
                            />
                        </Row>
                        <Row>
                            <label htmlFor="garantia"
                                onChange={(e) => setGarantia(e.target.value)}
                            >Garantia:</label>
                            <select id="garantia" name="garantia" defaultValue="">
                                <option value="" disabled>Selecciona una opción</option>
                                <option value="1">1 año</option>
                                <option value="2">2 años</option>
                                <option value="sin">Sin garantia</option>
                            </select>
                        </Row>
                        <Row>
                            <label htmlFor="descuento" onChange={(e) => setDescuento(e.target.value)}
                            >Descuento</label>
                            <input type="text" id="descuento" name="descuento" />
                        </Row>
                    </Col>
                    <Col lg={6}>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Concepto</th>
                                    <th>Valor</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td>Subtotal</td>
                                    <td>${subtotal}</td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>IVA (19%)</td>
                                    <td>${iva}</td>

                                </tr>
                                <tr>
                                    <td>3</td>
                                    <td>Descuento</td>
                                    <td>${descuentoNum}</td>
                                </tr>
                                <tr>
                                    <td>4</td>
                                    <td>Total</td>
                                    <td>${total}</td>
                                </tr>
                            </tbody>
                        </Table>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Cotizador;