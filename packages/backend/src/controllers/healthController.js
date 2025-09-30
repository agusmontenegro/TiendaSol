
export class HealthController {
  async health(req, res) {
    res.status(200).json("Todo ok");
  }
}